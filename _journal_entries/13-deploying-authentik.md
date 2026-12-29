---
published_on: "2026-12-29"
permalink: /journal/deploying-authentik.html
reading_order: 13
written_on: "2026-12-29"
title: "Deploying Authentik for individual sign-in"
summary: "How I set up an identity service and tested whether I could recover its database."
tags:
  - Project Plutarch
  - Kubernetes
  - Authentik
  - PostgreSQL
---

## Giving people their own accounts

I wanted to give people individual access to the tools in Plutarch. A shared
administrator account makes it difficult to tell who made a change or to
withdraw access from one person. I chose Authentik after comparing it with
Keycloak. I wanted one place to manage identities that several applications
and clusters could use.

I kept the existing logins available while I set up Authentik. That gave me
a way to administer the platform while I tested the new sign-in service.

## Choosing where to keep identities

Authentik needs PostgreSQL to store users, policies and sign-in flows. Its
Helm chart can install a database alongside the application. I chose to
manage PostgreSQL separately with CloudNativePG so that another database
instance could take over if the primary failed.

I set up three instances with persistent storage. That choice adds an
operator to maintain and uses more storage. Replication is asynchronous,
so a failure can still cost recent writes. A mistaken deletion can also
reach every copy.

I took a database backup and restored it into a separate database. The user
count matched the original. That gave me a first check on the backup, though
it left the task of recovering the whole service open.

## Testing the sign-in page

I deployed the Authentik server and its background worker. Vault supplied
the application key and database credentials through Vault Secrets Operator.
I used cert-manager for the web certificate and checked that the browser
could reach the sign-in page through the private gateway.

I could then sign in to Authentik itself. Each application still needs its
own sign-in configuration and a decision about which users can access it.
I wanted to test those connections individually before retiring any existing
administrator access.
