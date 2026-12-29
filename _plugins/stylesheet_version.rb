# The theme fingerprints its entry file but misses changes to Sass partials.
# Keep the existing asset path and version it with the compiled stylesheet.
require "digest"

Jekyll::Hooks.register :site, :post_render do |site|
  stylesheet = site.pages.find { |page| page.url == "/assets/css/main.css" }
  css = stylesheet&.output.to_s
  if css.empty?
    css = Dir[site.in_source_dir("_sass", "**", "*.scss")].sort.map { |path| File.binread(path) }.join
  end
  version = Digest::SHA256.hexdigest(css)[0, 16]
  (site.pages + site.documents.to_a).each do |page|
    next unless page.output_ext == ".html" && page.output.is_a?(String)

    page.output = page.output.gsub(%r{(/assets/css/main\.css\?v=)[a-f0-9]+}i) do
      "#{Regexp.last_match(1)}#{version}"
    end
  end
end
