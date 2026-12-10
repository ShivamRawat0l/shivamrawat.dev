import { Tag } from './Tag';
import { TechIcon } from './TechIcon';

type StackTagsProps = { items: string[] };

export function StackTags({ items }: StackTagsProps) {
	return (
		<div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
			{items.map((name) => (
				<Tag key={name}>
					<TechIcon name={name} />
					{name}
				</Tag>
			))}
		</div>
	);
}
