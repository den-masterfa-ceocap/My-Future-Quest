import { NextRequest, NextResponse } from 'next/server';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { r2 } from '@/lib/r2';
import { v4 as uuidv4 } from 'uuid';

export async function POST(req: NextRequest) {
  try {
    const { filename, contentType } = await req.json();

    if (!filename || !contentType) {
      return NextResponse.json({ error: 'Filename and Content-Type are required' }, { status: 400 });
    }

    // สร้างชื่อไฟล์ใหม่เพื่อป้องกันชื่อซ้ำ
    const ext = filename.split('.').pop();
    const uniqueFilename = `${uuidv4()}.${ext}`;
    const bucket = process.env.CLOUDFLARE_R2_BUCKET_NAME || '';

    const command = new PutObjectCommand({
      Bucket: bucket,
      Key: uniqueFilename,
      ContentType: contentType,
    });

    // สร้าง Pre-signed URL มีอายุ 5 นาที (300 วินาที)
    const signedUrl = await getSignedUrl(r2, command, { expiresIn: 300 });

    const publicUrl = `${process.env.CLOUDFLARE_R2_PUBLIC_URL}/${uniqueFilename}`;

    return NextResponse.json({ 
      success: true, 
      uploadUrl: signedUrl, 
      publicUrl: publicUrl,
      filename: uniqueFilename 
    });

  } catch (error) {
    console.error('Error generating pre-signed URL:', error);
    return NextResponse.json({ error: 'ไม่สามารถสร้าง URL สำหรับอัปโหลดไฟล์ได้จ้ะ' }, { status: 500 });
  }
}
