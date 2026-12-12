/** Square avatar crops from profile.png — crisp on 1×/2×/3× rails. */
export const profileAvatar = {
  webp: {
    128: '/profile/avatar-128.webp',
    256: '/profile/avatar-256.webp',
    512: '/profile/avatar-512.webp',
  },
  jpg: {
    128: '/profile/avatar-128.jpg',
    256: '/profile/avatar-256.jpg',
    512: '/profile/avatar-512.jpg',
  },
} as const

export const profileAvatarWebpSrcSet = [
  `${profileAvatar.webp[128]} 128w`,
  `${profileAvatar.webp[256]} 256w`,
  `${profileAvatar.webp[512]} 512w`,
].join(', ')

export const profileAvatarJpgSrcSet = [
  `${profileAvatar.jpg[128]} 128w`,
  `${profileAvatar.jpg[256]} 256w`,
  `${profileAvatar.jpg[512]} 512w`,
].join(', ')

/** Default for small chrome (sidebar / mobile toggle). */
export const profilePhotoLight = {
  webp: profileAvatar.webp[256],
  jpg: profileAvatar.jpg[256],
} as const

/** @deprecated Use profilePhotoLight */
export const profilePhotoWebp = profilePhotoLight.webp
/** @deprecated Use profilePhotoLight */
export const profilePhotoJpg = profilePhotoLight.jpg

export const profilePhotoSources = [
  profileAvatar.webp[128],
  profileAvatar.webp[256],
  profileAvatar.jpg[256],
] as const
