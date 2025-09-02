type Params = Promise<{id: string[]}>

export default async function DocPage({params}: {params: Params}) {
  const paramsArray = await params || { id: [] }
  return (
    <div>DocPage {paramsArray.id.join("/")}</div>
  )
}
