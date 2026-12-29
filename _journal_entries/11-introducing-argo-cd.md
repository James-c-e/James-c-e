---
published_on: "2026-12-29"
permalink: /journal/introducing-argo-cd.html
reading_order: 11
written_on: "2026-12-26"
title: "Introducing Argo CD"
summary: "Adding a GitOps dashboard while keeping existing services under their current management."
tags:
  - Project Plutarch
  - Kubernetes
  - Argo CD
---

## Preparing for GitOps

As the platform grows, I want a clearer way to see which application settings
are in Git and how they compare with the cluster. I installed Argo CD, an
open-source tool that can compare declared application configuration with what
is running and apply changes when asked.

I connected it to the platform repository and checked that the connection works.
The repository is registered without credentials because it is public. Adding a
repository alone does not hand control of its applications to Argo CD.

## Starting without automatic changes

Existing services were installed using different workflows, and moving them
requires care. At this stage I left the application list empty and disabled automatic
synchronisation. That gave me time to understand the differences and choose a
first service to adopt, without two tools trying to manage it at once.

The dashboard uses HTTPS with a certificate issued by the existing private
certificate authority. I kept the built-in administrator login for the initial
setup and plan to replace shared access with individual sign-in when the
identity service is ready. The administrator has significant control over the
cluster, so access to it needs the same care as other infrastructure credentials.
