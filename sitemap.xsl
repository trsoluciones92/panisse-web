<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="3.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
<xsl:template match="/">
<html>
<head>
  <title>Sitemap - Panisse Óptica Lugo</title>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <style>
    body{font-family:system-ui,sans-serif;max-width:800px;margin:40px auto;padding:0 20px;color:#1C1C1C;background:#F7F5F2}
    h1{font-size:28px;margin-bottom:8px}
    p{color:#6B6560;font-size:14px;margin-bottom:32px}
    table{width:100%;border-collapse:collapse;background:#fff}
    th{text-align:left;padding:12px 16px;background:#1C1C1C;color:#fff;font-size:12px;text-transform:uppercase;letter-spacing:.08em}
    td{padding:10px 16px;border-bottom:1px solid #E5E0DB;font-size:13px}
    tr:hover td{background:#F0EDE9}
    .prio{display:inline-block;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:600}
    .prio-1{background:#C87A6E;color:#fff}
    .prio-09{background:#2D5F6E;color:#fff}
    .prio-07{background:#EBE5DC;color:#1C1C1C}
    .prio-02{background:#E5E0DB;color:#6B6560}
    a{color:#C87A6E}
  </style>
</head>
<body>
  <h1>🧭 Sitemap — Panisse Óptica Lugo</h1>
  <p>Mapa del sitio para motores de búsqueda. <xsl:value-of select="count(//sitemap:url)"/> páginas indexadas.</p>
  <table>
    <tr><th>URL</th><th>Prioridad</th><th>Última modificación</th></tr>
    <xsl:for-each select="//sitemap:url">
      <tr>
        <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
        <td><span class="prio prio-{translate(sitemap:priority,'.','-')}"><xsl:value-of select="sitemap:priority"/></span></td>
        <td><xsl:value-of select="sitemap:lastmod"/></td>
      </tr>
    </xsl:for-each>
  </table>
</body>
</html>
</xsl:template>
</xsl:stylesheet>
