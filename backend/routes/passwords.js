import { Router } from 'express'
import { Password } from '../models/Password.js'

export const passwordsRouter = Router()

passwordsRouter.get('/', async (req, res) => {
  const items = await Password.find().sort({ createdAt: -1 }).lean()
  res.json(items)
})

passwordsRouter.post('/', async (req, res) => {
  const { site, username, password } = req.body ?? {}

  if (!site || !username || !password) {
    return res.status(400).json({ message: 'site, username, password required' })
  }

  const created = await Password.create({ site, username, password })
  res.status(201).json(created)
})

passwordsRouter.put('/:id', async (req, res) => {
  const { id } = req.params
  const { site, username, password } = req.body ?? {}

  const updated = await Password.findByIdAndUpdate(
    id,
    { site, username, password },
    { new: true, runValidators: true }
  )

  if (!updated) return res.status(404).json({ message: 'Not found' })
  res.json(updated)
})

passwordsRouter.delete('/:id', async (req, res) => {
  const { id } = req.params
  const deleted = await Password.findByIdAndDelete(id)
  if (!deleted) return res.status(404).json({ message: 'Not found' })
  res.status(204).send()
})

