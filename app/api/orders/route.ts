import { createClient } from '@/lib/supabase-server'
import { NextResponse } from 'next/server'
import type { OrderItem } from '@/types'

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

export async function POST(request: Request) {
  const supabase = await createClient()
  const body = await request.json()
  const { customer_name, customer_contact, items, notes } = body as {
    customer_name: string
    customer_contact: string
    items: OrderItem[]
    notes?: string
  }

  if (!customer_name || !customer_contact || !items?.length) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0)

  const { data, error } = await supabase
    .from('orders')
    .insert({ customer_name, customer_contact, items, total, notes, status: 'pending' })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data, { status: 201 })
}
