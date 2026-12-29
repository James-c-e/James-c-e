---
published_on: "2026-12-29"
permalink: /journal/adding-metrics-server.html
reading_order: 10
written_on: "2026-12-26"
title: "Adding Metrics Server"
summary: "Making current CPU and memory use visible to Kubernetes and its dashboard."
tags:
  - Project Plutarch
  - Kubernetes
  - Metrics
---

## A clearer view of resource use

A list of running workloads is useful, but it does not show how much CPU and
memory they are using. I added Metrics Server to provide that current view to
Kubernetes and tools such as the dashboard. It is a small foundation for later
monitoring, with historical graphs and alerting still to come.

## Keeping the connection verified

The first installation could not verify the certificates presented by the nodes.
Instead of turning certificate checks off, I configured the nodes to request
certificates containing their own addresses and checked the requests before
approving them. Metrics Server can now collect data with verification enabled.

The initial approvals were manual. Future node certificate renewals will need
the same attention until an appropriate automatic approval process is chosen.
That adds an operational task, but it keeps the trust decision explicit.
