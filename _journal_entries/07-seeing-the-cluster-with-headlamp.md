---
published_on: "2026-12-29"
permalink: /journal/seeing-the-cluster-with-headlamp.html
reading_order: 7
written_on: "2026-12-26"
title: "Seeing the cluster with Headlamp"
summary: "Why I added a simple, read-only dashboard to explore my Kubernetes cluster."
tags:
  - Project Plutarch
  - Kubernetes
  - Headlamp
---

## Making the cluster easier to explore

As the number of services in Plutarch grew, I wanted a quick way to see what
was running without remembering a different command for every question. I chose
Headlamp, a free, open-source Kubernetes dashboard that can run inside the
cluster itself. It gives me one place to look at workloads, nodes and logs.

## Starting with a view-only account

For now, I want to understand the cluster rather than change it from the
browser. I set up a viewer account that can inspect workloads and read logs but
cannot change resources or read Kubernetes Secrets. I initially signed in with a
short-lived token and could generate another when it expired.
That is an extra step compared with an automatic login, but it keeps the
dashboard from quietly acting as a cluster administrator.

While preparing a sign-in service, I temporarily removed the login
step and given the dashboard itself the same read-only access. This makes it
easier to use, but anyone who can reach it can see the same information. I plan
to replace the shared access with individual sign-in when that service is ready.

## Keeping access private

The dashboard is available on the private network over HTTPS. Its certificate
comes from my existing private certificate authority, which means a device must
trust that authority before its browser can verify the connection. I kept the
existing network separation in place and did not expose the dashboard to the
internet.

## What I can see now

Before changing the dashboard login, I checked that an unauthenticated Kubernetes API request could not read cluster information, that the
viewer could list namespaces, and that the same account was denied access to
Secrets. The dashboard can show the resources and their status immediately.
Live CPU and memory graphs need a separate metrics service, which I have left
for a later step rather than adding another component before I need it.
