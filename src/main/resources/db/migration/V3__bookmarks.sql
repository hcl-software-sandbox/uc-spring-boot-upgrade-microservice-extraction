create table article_bookmarks (
  user_id varchar(255) not null,
  article_id varchar(255) not null,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  unique (user_id, article_id)
);
