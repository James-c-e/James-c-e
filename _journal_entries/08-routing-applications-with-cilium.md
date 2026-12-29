---
published_on: "2026-12-29"
permalink: /journal/routing-applications-with-cilium.html
reading_order: 8
written_on: "2026-12-26"
title: "Routing applications with Cilium"
summary: "Creating a shared private entry point for applications using the Gateway API."
tags:
  - Project Plutarch
  - Kubernetes
  - Cilium
---

## A shared way in

As more applications arrive, giving each one a separate address becomes harder
to manage. I enabled Cilium's Gateway API support to give web applications a
shared entry point. A route uses the requested hostname to select the service
behind it, so adding an application does not necessarily mean adding another
load balancer.

I kept the gateway on the private network and limited which routes can attach
to it. Requests using HTTP are redirected to HTTPS. A small welcome service let
me test the complete path from a hostname to a running application.

## Keeping existing services available

The gateway can also pass an encrypted connection directly to an application
when that application already handles HTTPS itself. I used this for two existing
services, keeping their certificates in place while routing both names through
the shared address. This approach means those applications see the gateway's
address as the connection source, a trade-off to remember when reviewing logs.
