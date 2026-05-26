import { pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { i18n } from "../i18n"

const PageTitle: QuartzComponent = ({ fileData, cfg, displayClass }: QuartzComponentProps) => {
  const title = cfg?.pageTitle ?? i18n(cfg.locale).propertyDefaults.title
  const baseDir = pathToRoot(fileData.slug!)
  return (
    <div class={classNames(displayClass, "page-title-wrapper")}>
      <a href={baseDir} class="page-title-link" aria-label={title}>
        <img
          src={`${baseDir}/static/lady_luck_logo.webp`}
          alt=""
          class="page-title-medallion"
          width="96"
          height="96"
        />
      </a>
      <h2 class="page-title">
        <a href={baseDir}>{title}</a>
      </h2>
    </div>
  )
}

PageTitle.css = `
.page-title-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
}
.page-title-link {
  display: inline-block;
  line-height: 0;
}
.page-title-medallion {
  width: 96px;
  height: 96px;
  display: block;
  border-radius: 50%;
}
.page-title {
  font-size: 1.75rem;
  margin: 0;
  font-family: var(--titleFont);
  text-align: center;
}
`

export default (() => PageTitle) satisfies QuartzComponentConstructor
