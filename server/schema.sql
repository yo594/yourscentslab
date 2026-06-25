create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null,
  price numeric(10, 2) not null,
  discount_price numeric(10, 2),
  stock_quantity integer not null default 0,
  sku text not null unique,
  category_id uuid references categories(id),
  tags text[] not null default '{}',
  images text[] not null default '{}',
  video text,
  fragrance_notes jsonb not null default '{}',
  gender text not null default 'Unisex',
  featured boolean not null default false,
  enabled boolean not null default true,
  seo jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  phone text,
  created_at timestamptz not null default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(id),
  status text not null default 'Pending',
  subtotal numeric(10, 2) not null default 0,
  shipping numeric(10, 2) not null default 0,
  tax numeric(10, 2) not null default 0,
  total numeric(10, 2) not null default 0,
  payment_method text not null,
  shipping_address jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  product_id uuid references products(id),
  quantity integer not null,
  unit_price numeric(10, 2) not null
);

create table if not exists meta_pixels (
  id uuid primary key default gen_random_uuid(),
  pixel_id text not null,
  status text not null default 'connected',
  tracked_events text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  payload jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists analytics_events_created_at_idx on analytics_events(created_at);
create index if not exists orders_status_idx on orders(status);
create index if not exists products_enabled_idx on products(enabled);

