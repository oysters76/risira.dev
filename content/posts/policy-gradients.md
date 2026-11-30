+++
title = "Policy Gradients, from First Principles"
date = 2026-11-25
author = "Risira Nissanka"
description = "Deriving the REINFORCE estimator and the policy gradient theorem from scratch."
categories = ["mathematics"]
tags = ["math", "reinforcement-learning"]
series = ["reinforcement-learning"]
toc = true
+++

Policy gradients are the foundation of a whole family of reinforcement learning algorithms. This post derives the core estimator from scratch — no black boxes.

<!--more-->

## Setup

We have a Markov decision process with states $s$, actions $a$, a policy $\pi_\theta(a \mid s)$ parameterized by $\theta$, and a reward function $r$. A trajectory is a sequence

$$
\tau = (s_0, a_0, s_1, a_1, \dots, s_T),
$$

and its total return is $R(\tau) = \sum_{t} r_t$.

Our objective is the expected return under the policy:

$$
J(\theta) = \mathbb{E}_{\tau \sim \pi_\theta}\big[R(\tau)\big]
= \int R(\tau)\, P(\tau; \theta)\, d\tau.
$$

## The log-derivative trick

We want $\nabla_\theta J(\theta)$, but $\theta$ appears inside the distribution $P(\tau; \theta)$. Move the gradient inside:

$$
\nabla_\theta J(\theta)
= \int R(\tau)\, \nabla_\theta P(\tau; \theta)\, d\tau.
$$

The *score function* (or log-derivative) identity

$$
\nabla_\theta P(\tau; \theta) = P(\tau; \theta)\, \nabla_\theta \log P(\tau; \theta)
$$

turns this into an expectation we can sample:

$$
\nabla_\theta J(\theta)
= \mathbb{E}_{\tau}\Big[R(\tau)\, \nabla_\theta \log P(\tau; \theta)\Big].
$$

## Expanding the trajectory likelihood

The trajectory probability factors as

$$
P(\tau; \theta) = p(s_0) \prod_{t=0}^{T-1} \pi_\theta(a_t \mid s_t)\, p(s_{t+1} \mid s_t, a_t).
$$

Taking the log:

$$
\log P(\tau; \theta)
= \log p(s_0) + \sum_{t} \Big[\log \pi_\theta(a_t \mid s_t) + \log p(s_{t+1} \mid s_t, a_t)\Big].
$$

The dynamics $p(s_{t+1} \mid s_t, a_t)$ and $p(s_0)$ do **not** depend on $\theta$, so their gradients vanish. What survives is only the policy's contribution:

$$
\nabla_\theta \log P(\tau; \theta)
= \sum_{t} \nabla_\theta \log \pi_\theta(a_t \mid s_t).
$$

## REINFORCE

Substituting back gives the **REINFORCE** estimator:

$$
\nabla_\theta J(\theta)
= \mathbb{E}_{\tau}\left[\left(\sum_{t} \nabla_\theta \log \pi_\theta(a_t \mid s_t)\right) R(\tau)\right].
$$

In practice we roll out $N$ trajectories and average:

$$
\nabla_\theta J(\theta)
\approx \frac{1}{N} \sum_{i=1}^{N} \sum_{t} \nabla_\theta \log \pi_\theta(a_t^{(i)} \mid s_t^{(i)})\, R(\tau^{(i)}).
$$

The update is gradient ascent: $\theta \leftarrow \theta + \alpha \nabla_\theta J(\theta)$.

## Variance and baselines

REINFORCE is unbiased but noisy. Since $\mathbb{E}[\nabla_\theta \log P] = 0$, we can subtract any constant baseline $b$ without changing the expectation:

$$
\nabla_\theta J(\theta)
= \mathbb{E}_{\tau}\left[\sum_{t} \nabla_\theta \log \pi_\theta(a_t \mid s_t)\, \big(R(\tau) - b\big)\right].
$$

A common choice is the state-value baseline $b = V(s_t)$, which leads toward actor–critic methods — a topic for another post.
