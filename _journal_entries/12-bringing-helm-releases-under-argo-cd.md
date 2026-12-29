---
published_on: "2026-12-29"
permalink: /journal/bringing-helm-releases-under-argo-cd.html
reading_order: 12
written_on: "2026-12-29"
title: "Bringing existing Helm releases under Argo CD"
summary: "How I checked what Argo CD would change before handing it control of running services."
tags:
  - Project Plutarch
  - Kubernetes
  - Argo CD
  - Helm
---

## Healthy and out of sync

When I registered Metrics Server in Argo CD, the dashboard showed two
seemingly contradictory results. The application was healthy and out of
sync. Kubernetes was running the service, but Argo CD still had differences
to reconcile.

I had installed Metrics Server with Helm. I pointed Argo CD at the same chart
version and the settings in Git, then compared the proposed changes with the
running resources. The difference was a small piece of metadata that tells
Argo CD which application manages each resource.

A change to the deployment could restart a service. Adding a tracking
annotation gave Argo CD a way to recognise the resources already there.

## Taking one service at a time

I synced Metrics Server manually, checked its health and repeated the process
for Headlamp, cert-manager, Vault and Longhorn. I left pruning off so that
Argo CD would not remove resources missing from the chart. I kept private
routes and certificates under their existing management.

Longhorn gave me a reason to look beyond the first sync. Its chart includes
a job that can force an uninstall when the application is deleted. A clean
comparison of the running resources tells me very little about that operation.
I recorded the deletion behaviour alongside the application definition.

Argo CD now renders the charts and applies changes. Helm's release history
stops at the last Helm operation, so I use Argo CD for subsequent updates.
Keeping sync manual gives me a chance to review each change before it reaches
the cluster.
