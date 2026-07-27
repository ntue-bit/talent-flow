import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker } from "react-day-picker"
import { cn } from "@/lib/utils"

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
        month: "space-y-4",
        caption: "flex justify-center pt-1 relative items-center",
        captionLabel: "text-sm font-medium",
        nav: "space-x-1 flex items-center",
        navButton: "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100",
        navButtonPrev: "absolute left-1",
        navButtonNext: "absolute right-1",
        table: "width-full border-collapse",
        head_row: "flex",
        head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
        row: "flex w-full mt-2",
        cell: "text-center text-sm p-5 first:[&:first-child>&__button]:ml-auto relative [&:last-child>&__button]:mr-auto",
        button: cn(
          "mx-auto h-9 w-9 rounded-md p-0 font-normal text-sm hover:bg-accent hover:text-accent-foreground"
        ),
        cellButton: "mx-auto h-9 w-9 rounded-md p-0 font-normal text-sm hover:bg-accent hover:text-accent-foreground",
        day: cn(
          "h-9 w-9 rounded-md p-0 font-normal text-sm hover:bg-accent hover:text-accent-foreground"
        ),
        selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
        range: "bg-accent text-accent-foreground",
        today: "bg-accent text-accent-foreground font-bold",
        outside: "text-muted-foreground opacity-50",
        disabled: "text-muted-foreground opacity-50",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        IconLeft: ({ ...props }) => <ChevronLeft className="h-4 w-4" />,
        IconRight: ({ ...props }) => <ChevronRight className="h-4 w-4" />,
      }}
      {...props}
    />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }