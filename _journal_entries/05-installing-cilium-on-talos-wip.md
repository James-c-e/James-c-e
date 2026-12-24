---
permalink: /journal/installing-cilium-on-talos.html
reading_order: 5
published_on: "2026-12-24"
written_on: "2026-12-20"
title: "Installing Cilium on Talos"
summary: "How I gave Kubernetes pods a network and checked that a web page was reachable across the cluster."
tags:
  - Project Plutarch
  - Talos Linux
  - Kubernetes
  - Networking
---

## What Cilium needed to do

I wanted a pod on one machine to be able to reach a pod on another. I also wanted applications to use a stable name for a group of pods, even as Kubernetes replaced individual members of that group.

Kubernetes calls that group’s network endpoint a Service. I chose Cilium for both pod networking and Service forwarding, so I could run without Flannel or kube-proxy. That gave me one networking component to configure, but it also meant that I needed to get Cilium working before applications could use either feature.

## Getting to the API

Cilium needs to talk to the Kubernetes API to learn about the cluster. The usual address for that API is itself a Kubernetes Service. How does Cilium reach it before Service forwarding works?

Talos provides a local API proxy called KubePrism. I pointed Cilium at that proxy on each machine so it could start without relying on the network it was about to set up.

I also configured Cilium to use the address ranges Kubernetes assigns to each node and the resource controls Talos already provides. The [Talos guide to deploying Cilium](https://docs.siderolabs.com/kubernetes-guides/cni/deploying-cilium) was useful here because the chart needs different settings from a typical Linux installation.

## Handling the generated files

I used Helm to generate the Kubernetes configuration and applied it with `kubectl`. Generating the file first let me inspect what would go into the cluster. It also revealed something important about what I could share.

The generated file included private keys for Cilium and Hubble, its network observability tool. I kept the commands in the project repository and moved the generated file into private storage. I also added a Git ignore rule for the file so a future render would stay out of version control.

## Testing with a web page

Once the nodes were ready, I put a small web server on each one. From every pod, I looked up the other pods by name and requested a page from each of them. I repeated the request using the Service name. Every request returned the expected page.

For the last check, I opened a temporary port on the nodes using a Kubernetes Service of type NodePort. I fetched the page from my computer through each node, then removed the test resources.

That gave me a way to check the path from a client to an application as well as the connections between pods. The next problem was [keeping application data when a pod moves](persistent-storage-with-longhorn.html).
