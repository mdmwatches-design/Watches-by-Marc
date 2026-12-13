import {sqliteTable,text,integer} from 'drizzle-orm/sqlite-core';
export const cmsOwner=sqliteTable('cms_owner',{id:integer('id').primaryKey(),userId:text('user_id').notNull(),createdAt:text('created_at').notNull()});
export const cmsContent=sqliteTable('cms_content',{id:integer('id').primaryKey(),draft:text('draft').notNull(),live:text('live').notNull(),revision:integer('revision').notNull().default(0),updatedAt:text('updated_at').notNull(),publishedAt:text('published_at')});
export const cmsMedia=sqliteTable('cms_media',{id:text('id').primaryKey(),name:text('name').notNull(),type:text('type').notNull(),size:integer('size').notNull(),ownerId:text('owner_id').notNull(),createdAt:text('created_at').notNull()});
