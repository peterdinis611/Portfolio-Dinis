import { profile } from '../../data/portfolio'
import {
  profileAvatar,
  profileAvatarJpgSrcSet,
  profileAvatarWebpSrcSet,
} from '../../lib/profile-image'
import { cn } from '../../lib/utils'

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
    <picture className={cn('relative block overflow-hidden', className)}>
      <source type="image/webp" srcSet={profileAvatarWebpSrcSet} sizes={sizes} />
      <img
        src={profileAvatar.jpg[256]}
        srcSet={profileAvatarJpgSrcSet}
        sizes={sizes}
        alt={profile.name}
        width={256}
        height={256}
        className="block h-full w-full bg-white object-cover object-center"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        draggable={false}
      />
    </picture>
  )
}
