import { POSTS } from '../data'
import { Banner, PostCard } from '../components/UI'

export default function Journal() {
  return (
    <>
      <Banner title="The journal" crumb="Journal" img="goonch4" />
      <section className="sec"><div className="wrap"><div className="grid3">{POSTS.map((p) => <PostCard key={p.id} p={p} />)}</div></div></section>
    </>
  )
}
