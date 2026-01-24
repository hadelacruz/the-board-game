import { Button } from "@shadcn/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@shadcn/ui/dialog"
import Image from "next/image"
import { Star, Users, ShoppingCart } from "lucide-react"
import { GameCardProps } from "@molecules/GameCard"
import { useTranslations } from 'next-intl'

type GameDetailProps = {
  game: GameCardProps | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function GameDetail({ game, open, onOpenChange }: GameDetailProps) {
  const t = useTranslations('Landing')
  if (!game) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">{game.title}</DialogTitle>
          <DialogDescription>
            {game.theme.charAt(0).toUpperCase() + game.theme.slice(1)} {t('game')}
          </DialogDescription>
        </DialogHeader>
        <div className="no-scrollbar -mx-4 max-h-[60vh] overflow-y-auto px-4">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg">
            <Image
              src={game.image}
              alt={game.title}
              fill
              className="object-cover"
            />
          </div>
          
          <div className="mt-6 space-y-4">
            <div className="space-y-3 pb-5">
              <div className="flex justify-center gap-3">
                <div className="flex flex-col items-start gap-2 rounded-md border border-border px-3 py-2 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`size-4 ${
                          star <= game.rating
                            ? 'fill-secondary text-secondary'
                            : 'fill-muted text-muted'
                        }`}
                      />
                    ))}
                  </div>
                  {game.reviews && game.reviews > 0 && (
                    <span className="text-muted-foreground text-sm">({game.reviews} {t('reviews')})</span>
                  )}
                </div>
                <div className="flex items-center gap-2 rounded-md border border-border px-3 py-2">
                  <Users className="size-4" />
                  <span className="text-sm font-medium flex text-center">{game.players} {t('players')}</span>
                </div>
              </div>
              <div className="flex justify-center">
                <span className="text-primary text-3xl font-bold">${game.price.toFixed(2)}</span>
              </div>
            </div>

            <div>
              <h3 className="mb-2 text-lg font-semibold">{t('description')}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {game.description || t('noDescription')}
              </p>
            </div>
          </div>
        </div>
        <DialogFooter className="flex-row gap-2">
          <DialogClose asChild>
            <Button variant="outline" className="flex-1">{t('close')}</Button>
          </DialogClose>
          <Button className="bg-primary hover:bg-primary/80 flex-1 gap-2">
            <ShoppingCart className="size-4" />
            {t('addToCart')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
