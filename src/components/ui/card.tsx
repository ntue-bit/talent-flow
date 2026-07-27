import * as React from "react"
import { CardPrimitive } from "@radix-ui/react-card"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const cardVariants = cva(
  "rounded-lg border bg-card text-card-foreground shadow-sm",
  {
    variants: {},
    defaultVariants: {},
  }
)

interface CardProps extends React.ComponentPropsWithoutRef<typeof CardPrimitive> {
  className?: string
}

const Card = React.forwardRef<React.ElementRef<typeof CardPrimitive>, CardProps>(
  ({ className, ...props }, ref) => (
    <CardPrimitive
      ref={ref}
      className={cn(cardVariants(), className)}
      {...props}
    />
  )
)
Card.displayName = CardPrimitive.displayName

const CardHeader = ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
  <div className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
)
CardHeader.displayName = "CardHeader"

const CardTitle = ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
  <h2 className={cn("text-2xl font-semibold leading-none tracking-tight", className)} {...props} />
)
CardTitle.displayName = "CardTitle"

const CardContent = ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
  <div className={cn("p-6 pt-0", className)} {...props} />
)
CardContent.displayName = "CardContent"

const CardFooter = ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
  <div className={cn("flex items-center p-6 pt-0", className)} {...props} />
)
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardTitle, CardContent, CardFooter }