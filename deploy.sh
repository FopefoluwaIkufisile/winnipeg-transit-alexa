#!/bin/bash

set -e

trap 'rm -f function.zip' EXIT

echo "Installing production dependencies..."
npm ci --omit=dev --loglevel=error --no-audit --no-fund >/dev/null

echo "Packaging Lambda function..."
rm -f function.zip
zip -qr function.zip index.js package.json src/ node_modules/

echo "Deploying to AWS Lambda..."

aws lambda update-function-code \
    --function-name winnipeg-transit-alexa \
    --zip-file fileb://function.zip \
    --region us-east-1 \
    --profile winnipeg-transit-developer \
    --no-cli-pager \
    --output off

echo "Waiting for deployment to complete..."

aws lambda wait function-updated \
    --function-name winnipeg-transit-alexa \
    --region us-east-1 \
    --profile winnipeg-transit-developer

echo "Deployment successful!"
