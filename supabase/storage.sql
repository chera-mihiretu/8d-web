-- Create private bucket for incoming music uploads
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'music-uploads',
  'music-uploads',
  false,
  52428800,
  array[
    'audio/mpeg',
    'audio/wav',
    'audio/x-wav',
    'audio/flac',
    'audio/ogg',
    'audio/mp4',
    'audio/aac',
    'audio/x-m4a',
    'application/octet-stream'
  ]
)
on conflict (id) do nothing;

-- Service role handles uploads via signed URLs from the backend.
-- No public read/write policies required for anonymous clients.
