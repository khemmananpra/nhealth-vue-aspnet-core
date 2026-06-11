#!/bin/bash

TAG="$1"
docker tag asia.gcr.io/nhealth-th-kube-dev/eam-hospital-portal:"$TAG" asia-southeast1-docker.pkg.dev/nhealth-th-kube-prod/nsmartplus/eam-hospital-portal:"$TAG"
docker push asia-southeast1-docker.pkg.dev/nhealth-th-kube-prod/nsmartplus/eam-hospital-portal:"$TAG"