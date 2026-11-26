import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import type { Metadata } from 'next';
import BlogIndex, { type BlogPost } from '@/components/BlogIndex';

export const metadata: Metadata = {
    title: 'Signal Log | b-tec',
    description: 'Essays and field notes on technology, digital intelligence, and the systems and ideas shaping how we live and work.',
    alternates: { canonical: 'https://www.b-tec.org/blog' },
};

export default function BlogPage() {
    const directory = path.join(process.cwd(), 'posts');
    const posts: BlogPost[] = fs.readdirSync(directory)
        .filter(filename => filename.endsWith('.mdx'))
        .map(filename => {
            const { data } = matter(fs.readFileSync(path.join(directory, filename), 'utf8'));
            return {
                slug: filename.slice(0, -4),
                frontMatter: { title: data.title, date: data.date, description: data.description },
            };
        });

    return <BlogIndex posts={posts} />;
}
