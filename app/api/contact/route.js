import { NextResponse } from 'next/server'

export async function POST(req){
  try {
    const body = await req.json()
    // Aqui seria persistido em DB ou enviado por email — por enquanto apenas ecoamos
    return NextResponse.json({ ok: true, received: body })
  } catch (e){
    return NextResponse.json({ ok: false, error: e.message }, { status: 400 })
  }
}
