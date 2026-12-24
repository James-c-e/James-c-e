---
permalink: /journal/configuring-talos-with-terraform.html
reading_order: 4
published_on: "2026-12-24"
written_on: "2026-12-20"
title: "Configuring Talos with Terraform"
summary: "How I turned machines waiting in maintenance mode into a Kubernetes cluster I could rebuild."
tags:
  - Project Plutarch
  - Talos Linux
  - Terraform
  - Kubernetes
---

## From maintenance mode to disk

After booting Talos over the network, I had machines waiting for their configuration. I could have prepared a file for each one by hand. I chose Terraform because I wanted to review the changes together and reuse the same setup when I added a machine.

I kept the common settings in a Terraform module and supplied the address and installation disk for each machine separately. Choosing the disk is the part I check most carefully. A disk name that is correct on one machine can point to a different drive on another.

## Choosing the installer

I used Talos Image Factory to build an installer with the system extensions I needed. That included the tools Longhorn would use later to connect to storage volumes.

The image that starts a machine over the network and the installer that writes Talos to disk are separate choices. I set the installer in Terraform so I could review the operating system and its extensions alongside the rest of the machine configuration.

## Starting Kubernetes

I gave the Kubernetes API a shared virtual address. That gives clients a consistent place to connect when a different control-plane machine takes over. I also allowed applications to run on the control plane so I could use the available capacity. The trade-off is that applications and cluster management share resources.

I wanted Cilium to handle pod networking and Service traffic, so I disabled Flannel and kube-proxy before starting Kubernetes. That left a deliberate gap in the build. I could reach the Kubernetes API while the nodes were still waiting for a network plugin.

## Keeping track of the cluster

I reviewed the Terraform plan, applied it and let Terraform bootstrap the cluster once through a control-plane machine. It also produced the client files I use to manage Talos and Kubernetes.

I keep those files, the machine inventory and the Terraform state in a separate local directory. The state records what Terraform has already created and includes sensitive information. Keeping it with the private configuration lets me share the module while retaining the information I need for the next run.

With the API reachable, I could move on to [installing Cilium](installing-cilium-on-talos.html).
