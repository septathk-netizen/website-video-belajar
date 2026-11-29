$dir = "D:\video belajr\public\images"
New-Item -ItemType Directory -Force -Path $dir | Out-Null

$assets = @{
  "hero.jpg" = "https://www.figma.com/api/mcp/asset/ef4a2537-2a0f-44c7-9a56-ed725aef089d.png"
  "logo.svg" = "https://www.figma.com/api/mcp/asset/965b1612-e9ee-48dd-8335-51c91513b6a5.svg"
  "avatar.png" = "https://www.figma.com/api/mcp/asset/09414a6a-0578-4571-9bb3-da60b3ba8535.png"
  "banner-cta.jpg" = "https://www.figma.com/api/mcp/asset/c0a15295-93c3-47ae-86b2-b770a5e316be.png"
  "banner-cta-2.png" = "https://www.figma.com/api/mcp/asset/5cf46b51-8c75-4113-96fd-b11c67695a7f.png"
  "social-1.svg" = "https://www.figma.com/api/mcp/asset/cd91d38f-5dac-4938-b7d4-a0577554d89a.svg"
  "social-2.svg" = "https://www.figma.com/api/mcp/asset/14ee28c5-d3ff-4acc-8bfa-b2eb02e1e4da.svg"
  "social-3.svg" = "https://www.figma.com/api/mcp/asset/1caf8f08-526e-45cc-a71f-b5c0dce4d4cb.svg"
  "social-4.svg" = "https://www.figma.com/api/mcp/asset/6b4a1012-fdc9-4144-99ca-22055947ef45.svg"
  "star.svg" = "https://www.figma.com/api/mcp/asset/65ae51b3-a0f4-4c84-88b2-6a8fc2eedd92.svg"
  "star-muted.svg" = "https://www.figma.com/api/mcp/asset/ad97eb7a-9faf-4735-b896-61d8562d5664.svg"
  "star-half.svg" = "https://www.figma.com/api/mcp/asset/edb8f8aa-fe7e-4b83-a475-56ccf3521ae2.svg"
  "course-1.png" = "https://www.figma.com/api/mcp/asset/0f16cd2d-d959-4904-9fe8-030387c7f605.png"
  "course-2.jpg" = "https://www.figma.com/api/mcp/asset/2370b4a2-241b-4964-9664-99e6309c1614.png"
  "course-3.jpg" = "https://www.figma.com/api/mcp/asset/037ef8fa-2d25-4e84-a7b8-5e575cca5b82.png"
  "course-4.jpg" = "https://www.figma.com/api/mcp/asset/f861cf9c-6e1d-424c-9528-147a41fc511b.png"
  "course-5.jpg" = "https://www.figma.com/api/mcp/asset/2bd1ea43-53cc-4f38-95d3-0c79d9724b44.png"
  "course-6.jpg" = "https://www.figma.com/api/mcp/asset/4c18c730-568b-43e5-b1f8-ab74232b38d4.png"
  "course-7.jpg" = "https://www.figma.com/api/mcp/asset/006dae38-d94c-4a28-a44c-cf738d1d618a.png"
  "course-8.jpg" = "https://www.figma.com/api/mcp/asset/4aa77a26-1a6c-4283-9035-623e3da490cd.png"
  "instructor-1.jpg" = "https://www.figma.com/api/mcp/asset/a1bf71ff-a179-43ef-93a1-53e7196eb176.png"
  "instructor-2.jpg" = "https://www.figma.com/api/mcp/asset/76c5dc1e-68bd-4129-b2df-91595131bf9b.png"
  "instructor-3.jpg" = "https://www.figma.com/api/mcp/asset/93bf7d05-8289-44a8-8cc4-31ba23e63fa2.png"
  "instructor-4.jpg" = "https://www.figma.com/api/mcp/asset/4857598b-4af3-4ef8-84c2-d290a96c7b6e.png"
  "instructor-5.jpg" = "https://www.figma.com/api/mcp/asset/56f12ad6-f38f-4a6a-9834-a605a5f17f5d.png"
  "instructor-6.jpg" = "https://www.figma.com/api/mcp/asset/b12aa5e0-bc9c-483c-ac60-184b132c6e6b.png"
  "instructor-7.jpg" = "https://www.figma.com/api/mcp/asset/cccb489a-c62e-4b5d-8a84-d3f1a2ebd02d.png"
  "instructor-8.jpg" = "https://www.figma.com/api/mcp/asset/19c77aaa-f587-4edb-9fb3-ceffff18a38d.png"
}

foreach ($name in $assets.Keys) {
  $out = Join-Path $dir $name
  try {
    Invoke-WebRequest -Uri $assets[$name] -OutFile $out -ErrorAction Stop
    Write-Output "OK $name"
  } catch {
    Write-Output "FAIL $name : $($_.Exception.Message)"
  }
}
