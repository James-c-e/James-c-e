---
permalink: /journal/beginning-project-plutarch-a-private-cloud-platform.html
reading_order: 1
published_on: "2026-11-29"
title: "Beginning Project Plutarch"
summary: "Why I’m building a private cloud and what I want to learn by running my own services."
tags:
  - Project Plutarch
  - Private cloud
  - Infrastructure
---

## What I want to run

I’ve built private clouds before. This time I want to document the decisions as I go, so someone else can follow the work and I can come back to it when I need to rebuild.

The test I have in mind is a familiar one. I want to take a photo on my phone, have it appear in my own photo library and still be able to get it back if a disk fails. Running the application is only part of that job. I also need to know who can reach it, where the files live and how to recover them.

## Keeping the hardware manageable

I’ve used rack servers in the past. They worked well, but the noise, power draw and space they needed made them a poor fit for home. I’m aiming for a smaller footprint and software I can run without paying for licences.

That limits how much spare capacity I have. A virtualisation layer would let me run several different operating systems on the same hardware, but I’d have another layer to maintain. For this project I’m starting with Talos Linux on the machines themselves and using Kubernetes to run the applications.

## Making the build repeatable

I want to describe the infrastructure in files I can review and reuse. It takes longer to write down a setting the first time than it does to click through a setup screen. The benefit comes when I need to repeat the change or work out what I did months earlier.

I’ll keep the reusable configuration public and store the details of my own installation separately. That lets someone else use the same approach with their own equipment.

## What comes first

Before I can host a photo library, file sharing or a password manager, I need a way to reach the machines and manage them safely. I’m starting with the network, then working through installation, application networking and storage. I’ll cover each decision in its own entry.
