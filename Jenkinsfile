pipeline {
  agent any

  environment {
    IMAGE = "ghcr.io/ashutoshkr221/jk"
  }

  stages {
    stage('Tooling') {
      steps {
        sh 'node --version'
        sh 'npm --version'
        sh 'docker --version'
      }
    }

    stage('Test') {
      steps {
        sh 'npm test'
      }
    }

    stage('Docker Build') {
      when { branch 'main' }
      steps {
        sh 'docker build -t $IMAGE:${BUILD_NUMBER} -t $IMAGE:latest .'
      }
    }

    stage('Push to GHCR') {
      when { branch 'main' }
      steps {
        withCredentials([usernamePassword(
          credentialsId: 'ghcr',
          usernameVariable: 'GHCR_USER',
          passwordVariable: 'GHCR_TOKEN'
        )]) {
          sh 'echo "$GHCR_TOKEN" | docker login ghcr.io -u "$GHCR_USER" --password-stdin'
          sh 'docker push $IMAGE:${BUILD_NUMBER}'
          sh 'docker push $IMAGE:latest'
        }
      }
    }
  }

  post {
    always {
      sh 'docker logout ghcr.io || true'
    }
  }
}
