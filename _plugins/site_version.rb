Jekyll::Hooks.register :site, :post_render do |site|
  next unless Jekyll.env == "production"

  version = site.time.to_i
  check = %(<script defer src="/assets/js/site-version.js?v=#{version}" data-version="#{version}"></script>)
  (site.pages + site.documents.to_a).each do |page|
    next unless page.output_ext == ".html" && page.output.is_a?(String)

    page.output = page.output.sub("</head>", "#{check}</head>")
  end
end

Jekyll::Hooks.register :site, :post_write do |site|
  File.write(site.in_dest_dir("site-version.txt"), site.time.to_i.to_s) if Jekyll.env == "production"
end
