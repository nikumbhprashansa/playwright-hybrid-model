pipeline {
    agent any

    tools {
        nodejs 'Node20'  // Configure this name in Jenkins Global Tool Configuration
    }

    environment {
        ENV = 'prod'
    }

    parameters {
        choice(name: 'TEST_TAG', choices: ['all', 'smoke', 'regression'], description: 'Select test suite to run')
        choice(name: 'ENVIRONMENT', choices: ['prod', 'trial', 'dev'], description: 'Select target environment')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
                bat 'npx playwright install --with-deps'
            }
        }

        stage('Run Tests') {
            steps {
                script {
                    env.ENV = params.ENVIRONMENT

                    def testCommand = 'npx playwright test'

                    if (params.TEST_TAG == 'smoke') {
                        testCommand += ' --grep @smoke'
                    } else if (params.TEST_TAG == 'regression') {
                        testCommand += ' --grep @regression'
                    }

                    // Continue even if tests fail (to generate reports)
                    bat(script: testCommand, returnStatus: true)
                }
            }
        }

        stage('Generate Allure Report') {
            steps {
                bat 'npx allure generate allure-results -o allure-report --clean'
            }
        }
    }

    post {
        always {

           
            // Archive test artifacts
            archiveArtifacts artifacts: 'test-results/**', allowEmptyArchive: true
            archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true
            archiveArtifacts artifacts: 'allure-report/**', allowEmptyArchive: true
            archiveArtifacts artifacts: 'custom-report/**', allowEmptyArchive: true

            // Publish Allure Report (requires Allure Jenkins Plugin)
           // allure includeProperties: false, results: [[path: 'allure-results']]
            allure(
            results: [[path: 'allure-results']],
            // This 'tool' value must match the 'Name' in Global Tool Configuration
            tool: 'AllureCommandline' 
        )

            // Publish HTML Report (requires HTML Publisher Plugin)
            publishHTML(target: [
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report',
                keepAll: true,
                alwaysLinkToLastBuild: true
            ])

            publishHTML(target: [
                reportDir: 'custom-report',
                reportFiles: 'report.html',
                reportName: 'Custom Test Report',
                keepAll: true,
                alwaysLinkToLastBuild: true
            ])

            // Clean workspace
            cleanWs()
        }

        success {
            echo 'All tests passed successfully!'
        }

        failure {
            echo 'Some tests failed. Check the reports for details.'
            // Uncomment below for Slack notification (requires Slack Plugin)
            // slackSend channel: '#qa-automation', color: 'danger',
            //     message: "Tests FAILED on ${params.ENVIRONMENT} - ${env.BUILD_URL}"
        }
    }
}
