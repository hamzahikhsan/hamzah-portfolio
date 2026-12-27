export interface Track {
  id: number;
  title: string;
  artist: string;
  /** Artwork and 30-second preview from the iTunes lookup API (country=id). */
  cover: string;
  preview: string;
  appleUrl: string;
  spotifyUrl: string;
}

/**
 * Apple can move preview files. If one stops loading, copy the new `previewUrl` from
 * https://itunes.apple.com/lookup?id=<id>&country=id
 */
export const TRACKS: Track[] = [
  {
    id: 1568980896,
    title: "Matasaburo",
    artist: "Yorushika",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/14/9e/88/149e8844-dc4f-af90-062a-2a6903b00e2f/21UMGIM41371.rgb.jpg/600x600bb.jpg",
    preview:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/26/21/98/26219840-cb70-a943-7037-6eb33f1834bf/mzaf_15044822432486070847.plus.aac.p.m4a",
    appleUrl: "https://music.apple.com/id/album/matasaburo/1568980595?i=1568980896",
    spotifyUrl: "https://open.spotify.com/search/yorushika%20matasaburo",
  },
  {
    id: 1793295104,
    title: "everything u are",
    artist: "Hindia",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/57/f8/d2/57f8d295-5ea9-f7b2-70ff-9494ce50fc5c/cover.jpg/600x600bb.jpg",
    preview:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ab/cb/60/abcb6010-e7cd-2a91-3cd2-e1c9cbd9cb75/mzaf_4791923426563091224.plus.aac.p.m4a",
    appleUrl: "https://music.apple.com/id/album/everything-u-are/1793295095?i=1793295104",
    spotifyUrl: "https://open.spotify.com/track/5WOSNVChcadlsCRiqXE45K",
  },
  {
    id: 1754102349,
    title: "FUNK UNIVERSO",
    artist: "Irokz",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/3a/1a/26/3a1a2678-35f4-52f4-22c6-60d59ebf9f8e/198588478509.jpg/600x600bb.jpg",
    preview:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/92/55/25/9255250a-75cc-96b7-dbfb-58ce00c30d48/mzaf_6976956096618067053.plus.aac.p.m4a",
    appleUrl: "https://music.apple.com/id/album/funk-universo/1754102341?i=1754102349",
    spotifyUrl: "https://open.spotify.com/track/466x7CJlVwiFdNTLvIXwZl",
  },
];
