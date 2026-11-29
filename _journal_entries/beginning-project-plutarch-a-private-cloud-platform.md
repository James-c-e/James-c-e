---
title: "Beginning Project Plutarch a Private Cloud Platform"
summary: "An introduction to Project Plutarch"
tags:
  - Project Plutarch
---

## Introduction

This is not my first private cloud build but I wanted to formalise the work I've done over the years and provide a repository that you could use to replicate your own.

## Objectives

- No paid licenses
- Infrastructure as Code first approach
- Minimal hardware footprint
- Replace a lot of my SaaS with Self Hosted options
  I Should be able to consume these Self Hosted options from my PC or Phone

## Where I’m starting

In the past I've used rack mounted servers either from HP or Dell, whilst these work fine and would be preferable at work, they are far too big and noisey at home! 


### Hardware

What I will be using:

1. x3 Optiplex 3040 16gb memory, 1tb storage.
2. x1 TPlink 16 port switch (TL-SG1016DE)
3. x1 Router with VLAN, Firewall and VPN capabilties

#### Reasoning

I will be adding more to this later but I've outlined the bare minimum. You could go smaller with an 8 port unmanaged switch but as I know I will be adding more devices and I want more control at the switch level, I've gone with a 16 port managed switch.

Overall the devices listed have low power draw, I would estimate around 60w continous with active workloads on the Optiplexs, this is quite significant as the rack servers in the past that I've used idle at 100w.

Another requirement that influenced the decision behind the Optiplexs is that I will be hosting a Kubernetes cluster. Talos Linux is a sensible choice here as it is free and designed around security.

I could have hosted a Proxmox cluster or any other hypervisor and then put Talos on that but the Optiplexs don't have the compute for that and Kubernetes offers the ability to have all of the configuration in manifests. 

Once I start going into the tech stack it will also make more sense!

Finally your router should have be able to segment your network using VLANs, inspect network traffic and deny/allow it and preform as a VPN gateway. Now you could outsource all of these features to free alternatives hosted on the Kubernetes cluster however as I have additional devices on my network, this approach of using an advanced home router makes it easier for me to manage.

We will actually be taking advantage of an additional VPN gateway hosted inside the cluster but I will get into that more later.


### Software

I've wrote an intial list of software below that I will be deploying, rather than bloating this entry I will keep the Why and tradeoffs for each individual entry.

#### Core Infrastructure

- Hashicorp Vault - Secret Management / Certificate Authority
- Authentik - Identity Provider
- Cilium - Container Network Interface
- Longhorn - Container Storage Interface
- Prometheus/Grafana - Monitoring
- CoreDNS - DNS
- Cert-manager - Certificate management in Kubernetes

#### Applications

- Vault Warden - Password Manager
- Netbird - VPN Gateway
- Immich  - iCloud but local
- NextCloud - Google Drive but local
