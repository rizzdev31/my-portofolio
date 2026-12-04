<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="id">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>XML Sitemap | RIZZ Portfolio Studio</title>
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            background: #0a0a0a;
            color: #f3f4f6;
            padding: 36px 20px;
            line-height: 1.6;
          }
          .wrap { max-width: 980px; margin: 0 auto; }
          .header {
            background: #141418;
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 16px;
            padding: 24px 28px;
            margin-bottom: 24px;
          }
          .badge {
            display: inline-block;
            background: rgba(255,106,22,0.15);
            border: 1px solid rgba(255,106,22,0.4);
            color: #ff6a16;
            font-size: 12px;
            font-weight: 700;
            padding: 4px 12px;
            border-radius: 999px;
            margin-bottom: 10px;
          }
          h1 { font-size: 26px; font-weight: 700; margin-bottom: 6px; }
          p { color: #a1a1aa; font-size: 14px; }
          .table-card {
            background: #141418;
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 16px;
            overflow-x: auto;
          }
          table { width: 100%; border-collapse: collapse; font-size: 14px; }
          th {
            text-align: left;
            padding: 14px 18px;
            background: rgba(255,255,255,0.03);
            color: #a1a1aa;
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            border-bottom: 1px solid rgba(255,255,255,0.08);
          }
          td {
            padding: 14px 18px;
            border-bottom: 1px solid rgba(255,255,255,0.06);
            vertical-align: middle;
          }
          tr:last-child td { border-bottom: none; }
          tr:hover td { background: rgba(255,255,255,0.02); }
          a { color: #ff6a16; text-decoration: none; font-weight: 500; word-break: break-all; }
          a:hover { text-decoration: underline; }
          .pill {
            display: inline-block;
            padding: 2px 9px;
            border-radius: 999px;
            background: rgba(255,255,255,0.06);
            color: #e4e4e7;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="header">
            <span class="badge">XML SITEMAP • SEO READY</span>
            <h1>RIZZ Portfolio Studio — Sitemap</h1>
            <p>
              Daftar seluruh halaman publik dan artikel yang dapat diindeks oleh Google Search (<xsl:value-of select="count(sitemap:urlset/sitemap:url)"/> URL terdaftar).
            </p>
          </div>
          <div class="table-card">
            <table>
              <thead>
                <tr>
                  <th>URL Halaman</th>
                  <th>Gambar</th>
                  <th>Frekuensi</th>
                  <th>Prioritas</th>
                  <th>Pembaruan</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:urlset/sitemap:url">
                  <tr>
                    <td>
                      <a href="{sitemap:loc}">
                        <xsl:value-of select="sitemap:loc"/>
                      </a>
                    </td>
                    <td>
                      <xsl:value-of select="count(image:image)"/>
                    </td>
                    <td>
                      <span class="pill"><xsl:value-of select="sitemap:changefreq"/></span>
                    </td>
                    <td>
                      <xsl:value-of select="sitemap:priority"/>
                    </td>
                    <td>
                      <xsl:value-of select="substring(sitemap:lastmod, 1, 10)"/>
                    </td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
