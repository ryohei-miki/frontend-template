type Post = {
  id: number;
  title: string;
  author: string;
};

export default async function FavoritePage() {
  const res = await fetch("http://localhost:3030/posts");
  const post: Post[] = await res.json();

  return (
    <div>
      <h1>Favorites</h1>
      <ul>
        {post.map((item) => (
          <li key={item.id}>
            {item.title} - {item.author}
          </li>
        ))}
      </ul>
    </div>
  );
}
