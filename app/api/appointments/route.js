import { NextResponse } from 'next/server'

export async function POST(req){
  try{
    const body = await req.json()
    // Simulação: validar campos essenciais
    if(!body.nome || !body.email || !body.data) return NextResponse.json({ok:false, error:'campos faltando'}, {status:400})
    return NextResponse.json({ok:true, data: body})
  }catch(e){
    return NextResponse.json({ok:false, error: e.message}, {status:400})
  }
}
