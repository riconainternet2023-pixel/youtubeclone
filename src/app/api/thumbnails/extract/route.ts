import { NextResponse } from 'next/server';
import { processVideoAndExtractThumbnails } from '@/lib/ffmpeg';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { videoId, videoUrl, filename, candidateCount = 5 } = body;

    const result = await processVideoAndExtractThumbnails(
      videoId || `vid_${Date.now()}`,
      videoUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      filename || 'video.mp4',
      { candidateCount }
    );

    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
