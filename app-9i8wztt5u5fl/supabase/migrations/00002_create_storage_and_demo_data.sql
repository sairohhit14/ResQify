-- Create storage bucket for disaster images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'app-9i8wztt5u5fl_disaster_images',
  'app-9i8wztt5u5fl_disaster_images',
  true,
  1048576,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']
);

-- Storage policies for disaster images
CREATE POLICY "Anyone can view disaster images" ON storage.objects
  FOR SELECT TO authenticated USING (bucket_id = 'app-9i8wztt5u5fl_disaster_images');

CREATE POLICY "Authenticated users can upload disaster images" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (bucket_id = 'app-9i8wztt5u5fl_disaster_images');

-- Enable realtime for disasters table
ALTER PUBLICATION supabase_realtime ADD TABLE disasters;
ALTER PUBLICATION supabase_realtime ADD TABLE resources;
ALTER PUBLICATION supabase_realtime ADD TABLE tasks;
ALTER PUBLICATION supabase_realtime ADD TABLE alerts;