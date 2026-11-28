import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

const inventaris = [
  {
    id: 1,
    nama: "Komputer",
    merk: "Asus",
    jumlah: 20
  },
  {
    id: 2,
    nama: "Proyektor",
    merk: "Epson",
    jumlah: 4
  },
  {
    id: 3,
    nama: "Switch",
    merk: "TP-Link",
    jumlah: 6
  },
  {
    id: 4,
    nama: "Router",
    merk: "Mikrotik",
    jumlah: 3
  }
]

app.get('/', (c) => {
  return c.text('API Inventaris Laboratorium')
})

app.get('/api/inventaris', (c) => {
  return c.json(inventaris)
})

app.get('/api/inventaris/:id', (c) => {
  const id = Number(c.req.param('id'))

  const item = inventaris.find(
    data => data.id === id
  )

  if (!item) {
    return c.json(
      { message: 'Data tidak ditemukan' },
      404
    )
  }

  return c.json(item)
})

app.post('/api/inventaris', async (c) => {
  const body = await c.req.json()

  const dataBaru = {
    id: inventaris.length + 1,
    nama: body.nama,
    merk: body.merk,
    jumlah: body.jumlah
  }

  inventaris.push(dataBaru)

  return c.json(
    {
      message: 'Data berhasil ditambahkan',
      data: dataBaru
    },
    201
  )
})

serve({
  fetch: app.fetch,
  port: 3000
})

console.log('Server berjalan di http://localhost:3000')