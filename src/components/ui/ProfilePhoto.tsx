import * as stylex from '@stylexjs/stylex'
import { profile } from '../../data/portfolio'
import {
  profileAvatar,
  profileAvatarJpgSrcSet,
  profileAvatarWebpSrcSet,
} from '../../lib/profile-image'
import { sx } from '../../lib/sx'

const styles = stylex.create({
  picture: {
    position: 'relative',
    display: 'block',
    overflow: 'hidden',
  },
  img: {
    display: 'block',
    height: '100%',
    width: '100%',
    backgroundColor: '#fff',
    objectFit: 'cover',
    objectPosition: 'center',
  },
})

type ProfilePhotoProps = {
  className?: string
  /** Preload on boot — eager + high fetch priority */
  priority?: boolean
  /**
   * Hint for `sizes` — CSS display width.
   * Rail ~38px → use `2.5rem`; about panel ~176px → `11rem`.
   */
  sizes?: string
}

export function ProfilePhoto({ className, priority = false, sizes = '2.5rem' }: ProfilePhotoProps) {
  return (
    <picture {...sx(styles.picture, className)}>
      <source type="image/webp" srcSet={profileAvatarWebpSrcSet} sizes={sizes} />
      <img
        src={profileAvatar.jpg[256]}
        srcSet={profileAvatarJpgSrcSet}
        sizes={sizes}
        alt={profile.name}
        width={256}
        height={256}
        {...sx(styles.img)}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        draggable={false}
      />
    </picture>
  )
}
