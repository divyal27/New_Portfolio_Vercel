import Image from "next/image"
import { USER } from "@/features/portfolio/data/user"

import { FlipSentences } from "./flip-sentences"

export function ProfileHeader() {
  return (
    <div className="screen-line-bottom grid grid-cols-[auto_1fr] grid-rows-[1fr_auto] overflow-y-clip border-x border-line">
      <div className="col-span-2 flex items-center justify-end p-3 font-mono text-lg font-bold tracking-tight text-muted-foreground sm:col-span-1 sm:col-start-2 sm:p-4">
        {`<DP />`}
      </div>

      <div className="flex flex-col sm:row-span-2 sm:row-start-1">
        <div className="screen-line-top mt-auto shrink-0 border-r border-line">
          <div className="mx-0.5 my-0.75 flex">
            <Image
              src={USER.avatar}
              alt={USER.displayName}
              width={48}
              height={48}
              className="size-12 rounded-full object-cover ring-1 ring-border"
              unoptimized
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="mt-auto border-t border-line">
          <div className="flex items-center gap-2 pl-4">
            <h1 className="-translate-y-px text-3xl font-semibold tracking-tight">
              {USER.displayName}
            </h1>
          </div>

          <FlipSentences className="h-12.5 border-t border-line py-1 pl-4 sm:h-9">
            {USER.flipSentences}
          </FlipSentences>
        </div>
      </div>
    </div>
  )
}
