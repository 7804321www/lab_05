import Badge from '@/components/common/Badge';
import Card from '@/components/common/Card';
import type { Post } from '@/types/api.types';
import { formatDate, plural, truncate } from '@/utils/format';

interface PostCardProps {
  post: Post;
}

/** Картка статті: категорія, заголовок, уривок тексту, автор, дата, теги. */
export default function PostCard({ post }: PostCardProps) {
  const comments = post._count.comments;

  return (
    <Card hoverable className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {post.category && <Badge variant="primary">{post.category.name}</Badge>}
        <time dateTime={post.createdAt} className="text-sm text-gray-500 dark:text-gray-400">
          {formatDate(post.createdAt)}
        </time>
      </div>
      <h2 className="text-lg font-semibold leading-snug">{post.title}</h2>
      <p className="flex-grow text-gray-600 dark:text-gray-300">{truncate(post.content)}</p>
      {post.tags.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label="Теги">
          {post.tags.map((tag) => (
            <li key={tag.id}>
              <Badge>#{tag.name}</Badge>
            </li>
          ))}
        </ul>
      )}
      <p className="text-sm text-gray-500 dark:text-gray-400">
        {post.author.username} · {comments}{' '}
        {plural(comments, ['коментар', 'коментарі', 'коментарів'])}
      </p>
    </Card>
  );
}
