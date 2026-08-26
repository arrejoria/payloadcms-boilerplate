import { HeroComponent } from '@/blocks/Hero/Component'

type Block = {
  blockType: string
  id?: string | null
  [key: string]: unknown
}

export function RenderBlocks({ blocks }: { blocks: Block[] | null | undefined }) {
  if (!blocks?.length) return null

  return blocks.map((block, index) => {
    const key = block.id ?? index

    switch (block.blockType) {
      case 'hero':
        return <HeroComponent key={key} {...(block as Parameters<typeof HeroComponent>[0])} />
      default:
        return null
    }
  })
}
