// Generouted, changes to this file will be overriden
/* eslint-disable */

import { components, hooks, utils } from '@generouted/react-router/client'

export type Path =
  | `/`
  | `/admin`
  | `/blog`
  | `/blog/:slug`
  | `/shop`
  | `/shop/:id`
  | `/shop/admin`
  | `/shop/cancel`
  | `/shop/checkout`
  | `/shop/success`
  | `/shop/track`

export type Params = {
  '/blog/:slug': { slug: string }
  '/shop/:id': { id: string }
}

export type ModalPath = never

export const { Link, Navigate } = components<Path, Params>()
export const { useModals, useNavigate, useParams } = hooks<Path, Params, ModalPath>()
export const { redirect } = utils<Path, Params>()
