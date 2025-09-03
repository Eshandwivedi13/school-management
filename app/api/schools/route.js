import { query } from '@/lib/db'
import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function POST(request) {
  try {
    const formData = await request.formData()
    const name = formData.get('name')
    const address = formData.get('address')
    const city = formData.get('city')
    const state = formData.get('state')
    const contact = formData.get('contact')
    const email_id = formData.get('email_id')
    const imageFile = formData.get('image')

    // Handle image upload
    const imageName = `${Date.now()}-${imageFile.name}`
    const imagePath = path.join(process.cwd(), 'public', 'school-images', imageName)
    
    // Convert image to buffer and save
    const bytes = await imageFile.arrayBuffer()
    const buffer = Buffer.from(bytes)
    
    // Ensure directory exists
    const dir = path.dirname(imagePath)
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }
    
    // Save file
    fs.writeFileSync(imagePath, buffer)

    // Insert into database
    const result = await query({
      query: 'INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
      values: [name, address, city, state, contact, `/school-images/${imageName}`, email_id],
    })

    return NextResponse.json({ message: 'School added successfully', id: result.insertId })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function GET() {
  try {
    const schools = await query({
      query: 'SELECT id, name, address, city, image FROM schools',
    })
    return NextResponse.json(schools)
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}