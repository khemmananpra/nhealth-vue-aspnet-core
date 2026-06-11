#!/bin/bash

TAG="$1"
docker build -t asia.gcr.io/nhealth-th-kube-dev/eam-hospital-portal:"$TAG" -f Dockerfile .
# docker push asia.gcr.io/nhealth-th-kube-dev/eam-hospital-portal:"$TAG"