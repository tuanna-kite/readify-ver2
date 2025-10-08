--
-- PostgreSQL database dump
--

-- Dumped from database version 16.9 (Debian 16.9-1.pgdg120+1)
-- Dumped by pg_dump version 16.8

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

ALTER TABLE IF EXISTS ONLY public.groups_permissions_permissions DROP CONSTRAINT IF EXISTS "FK_fa664d8f9d0293bcb3e88f5711b";
ALTER TABLE IF EXISTS ONLY public.order_items DROP CONSTRAINT IF EXISTS "FK_f1d359a55923bb45b057fbdab0d";
ALTER TABLE IF EXISTS ONLY public.products DROP CONSTRAINT IF EXISTS "FK_ee85be7fb0ea927918c34175c91";
ALTER TABLE IF EXISTS ONLY public.favorites DROP CONSTRAINT IF EXISTS "FK_e747534006c6e3c2f09939da60f";
ALTER TABLE IF EXISTS ONLY public.bundles_products_products DROP CONSTRAINT IF EXISTS "FK_dde2c71bef8cabe02d1ff29eed1";
ALTER TABLE IF EXISTS ONLY public.categories_products_products DROP CONSTRAINT IF EXISTS "FK_dcbd028e554a81deb0a89cc3e8a";
ALTER TABLE IF EXISTS ONLY public.tags_products_products DROP CONSTRAINT IF EXISTS "FK_befb86382f9abc7ce25d1fc73fa";
ALTER TABLE IF EXISTS ONLY public.categories_products_products DROP CONSTRAINT IF EXISTS "FK_b5a4476a30f188bf0d672b985b7";
ALTER TABLE IF EXISTS ONLY public.payments DROP CONSTRAINT IF EXISTS "FK_af929a5f2a400fdb6913b4967e1";
ALTER TABLE IF EXISTS ONLY public.promotion_rules DROP CONSTRAINT IF EXISTS "FK_ad155d27ac89303ba1223542f33";
ALTER TABLE IF EXISTS ONLY public.promotion_products DROP CONSTRAINT IF EXISTS "FK_a67938085592f62f799437cbb48";
ALTER TABLE IF EXISTS ONLY public.read_progress DROP CONSTRAINT IF EXISTS "FK_a14a142d94481aa803d2e47ac3b";
ALTER TABLE IF EXISTS ONLY public.promotion_products DROP CONSTRAINT IF EXISTS "FK_a0bf88a82d8642db2496a087435";
ALTER TABLE IF EXISTS ONLY public.promotion_categories DROP CONSTRAINT IF EXISTS "FK_9bc4b285b3324886a5d7e4cfef7";
ALTER TABLE IF EXISTS ONLY public.verification_codes DROP CONSTRAINT IF EXISTS "FK_9a854eeb4598a22d554ecfe6e81";
ALTER TABLE IF EXISTS ONLY public.categories DROP CONSTRAINT IF EXISTS "FK_9a6f051e66982b5f0318981bcaa";
ALTER TABLE IF EXISTS ONLY public.cart_items DROP CONSTRAINT IF EXISTS "FK_84e765378a5f03ad9900df3a9ba";
ALTER TABLE IF EXISTS ONLY public.bundles_products_products DROP CONSTRAINT IF EXISTS "FK_81a7bef3f211f7b318b0d624d01";
ALTER TABLE IF EXISTS ONLY public.reviews DROP CONSTRAINT IF EXISTS "FK_7ed5659e7139fc8bc039198cc1f";
ALTER TABLE IF EXISTS ONLY public.products DROP CONSTRAINT IF EXISTS "FK_76ec85a3cf5734a18f3fecda246";
ALTER TABLE IF EXISTS ONLY public.promotion_usage_logs DROP CONSTRAINT IF EXISTS "FK_6c48047a8a655276932894a643d";
ALTER TABLE IF EXISTS ONLY public.promotion_categories DROP CONSTRAINT IF EXISTS "FK_4da01f8378f9a95a1bb0a89b500";
ALTER TABLE IF EXISTS ONLY public.groups_permissions_permissions DROP CONSTRAINT IF EXISTS "FK_453ee871535f687cfefbb21a63c";
ALTER TABLE IF EXISTS ONLY public.users_groups_groups DROP CONSTRAINT IF EXISTS "FK_270e39efd76d142903fd6ed528f";
ALTER TABLE IF EXISTS ONLY public.read_progress DROP CONSTRAINT IF EXISTS "FK_247fe118d5bd86e691b90b6579d";
ALTER TABLE IF EXISTS ONLY public.tags_products_products DROP CONSTRAINT IF EXISTS "FK_1e0758222f8c01385e7f6795d08";
ALTER TABLE IF EXISTS ONLY public.users_groups_groups DROP CONSTRAINT IF EXISTS "FK_1b46034fbd69664807cb4afb16f";
ALTER TABLE IF EXISTS ONLY public.orders DROP CONSTRAINT IF EXISTS "FK_151b79a83ba240b0cb31b2302d1";
ALTER TABLE IF EXISTS ONLY public.promotion_usage_logs DROP CONSTRAINT IF EXISTS "FK_0d5639051c49cb031fce0bf08e3";
DROP INDEX IF EXISTS public."IDX_fa664d8f9d0293bcb3e88f5711";
DROP INDEX IF EXISTS public."IDX_f068a15d416578e89d41189ca2";
DROP INDEX IF EXISTS public."IDX_dde2c71bef8cabe02d1ff29eed";
DROP INDEX IF EXISTS public."IDX_dcbd028e554a81deb0a89cc3e8";
DROP INDEX IF EXISTS public."IDX_befb86382f9abc7ce25d1fc73f";
DROP INDEX IF EXISTS public."IDX_b5a4476a30f188bf0d672b985b";
DROP INDEX IF EXISTS public."IDX_b3aa10c29ea4e61a830362bd25";
DROP INDEX IF EXISTS public."IDX_a67938085592f62f799437cbb4";
DROP INDEX IF EXISTS public."IDX_a0bf88a82d8642db2496a08743";
DROP INDEX IF EXISTS public."IDX_9bc4b285b3324886a5d7e4cfef";
DROP INDEX IF EXISTS public."IDX_81a7bef3f211f7b318b0d624d0";
DROP INDEX IF EXISTS public."IDX_7da4ed9b523bde1ca02ff41225";
DROP INDEX IF EXISTS public."IDX_50bab535e2d3397c8ca26410eb";
DROP INDEX IF EXISTS public."IDX_4da01f8378f9a95a1bb0a89b50";
DROP INDEX IF EXISTS public."IDX_464f927ae360106b783ed0b410";
DROP INDEX IF EXISTS public."IDX_453ee871535f687cfefbb21a63";
DROP INDEX IF EXISTS public."IDX_420d9f679d41281f282f5bc7d0";
DROP INDEX IF EXISTS public."IDX_270e39efd76d142903fd6ed528";
DROP INDEX IF EXISTS public."IDX_1e0758222f8c01385e7f6795d0";
DROP INDEX IF EXISTS public."IDX_1b46034fbd69664807cb4afb16";
ALTER TABLE IF EXISTS ONLY public.authors DROP CONSTRAINT IF EXISTS "UQ_f068a15d416578e89d41189ca25";
ALTER TABLE IF EXISTS ONLY public.groups DROP CONSTRAINT IF EXISTS "UQ_eccfe767267171ae21e7cbf183d";
ALTER TABLE IF EXISTS ONLY public.permissions DROP CONSTRAINT IF EXISTS "UQ_d090ad82a0e97ce764c06c7b312";
ALTER TABLE IF EXISTS ONLY public.tags DROP CONSTRAINT IF EXISTS "UQ_b3aa10c29ea4e61a830362bd25a";
ALTER TABLE IF EXISTS ONLY public.series DROP CONSTRAINT IF EXISTS "UQ_aabf879e0e06d1b37922d5c9664";
ALTER TABLE IF EXISTS ONLY public.promotions DROP CONSTRAINT IF EXISTS "UQ_8ab10e580f70c3d2e2e4b31ebf2";
ALTER TABLE IF EXISTS ONLY public.bundles DROP CONSTRAINT IF EXISTS "UQ_7da4ed9b523bde1ca02ff412250";
ALTER TABLE IF EXISTS ONLY public.permissions DROP CONSTRAINT IF EXISTS "UQ_48ce552495d14eae9b187bb6716";
ALTER TABLE IF EXISTS ONLY public.products DROP CONSTRAINT IF EXISTS "UQ_464f927ae360106b783ed0b4106";
ALTER TABLE IF EXISTS ONLY public.categories DROP CONSTRAINT IF EXISTS "UQ_420d9f679d41281f282f5bc7d09";
ALTER TABLE IF EXISTS ONLY public.payments DROP CONSTRAINT IF EXISTS "REL_af929a5f2a400fdb6913b4967e";
ALTER TABLE IF EXISTS ONLY public.bundles_products_products DROP CONSTRAINT IF EXISTS "PK_ebf06902b8123843c591aeebe16";
ALTER TABLE IF EXISTS ONLY public.tags DROP CONSTRAINT IF EXISTS "PK_e7dc17249a1148a1970748eda99";
ALTER TABLE IF EXISTS ONLY public.series DROP CONSTRAINT IF EXISTS "PK_e725676647382eb54540d7128ba";
ALTER TABLE IF EXISTS ONLY public.groups_permissions_permissions DROP CONSTRAINT IF EXISTS "PK_e5c9c8ae4761f3985c72b880076";
ALTER TABLE IF EXISTS ONLY public.categories_products_products DROP CONSTRAINT IF EXISTS "PK_df11914ffb834bdef013f7e660e";
ALTER TABLE IF EXISTS ONLY public.authors DROP CONSTRAINT IF EXISTS "PK_d2ed02fabd9b52847ccb85e6b88";
ALTER TABLE IF EXISTS ONLY public.bundles DROP CONSTRAINT IF EXISTS "PK_a9118b2e4597aede4d5d4c43433";
ALTER TABLE IF EXISTS ONLY public.users DROP CONSTRAINT IF EXISTS "PK_a3ffb1c0c8416b9fc6f907b7433";
ALTER TABLE IF EXISTS ONLY public.promotion_rules DROP CONSTRAINT IF EXISTS "PK_9829d743976c2f9285de03ed70a";
ALTER TABLE IF EXISTS ONLY public.permissions DROP CONSTRAINT IF EXISTS "PK_920331560282b8bd21bb02290df";
ALTER TABLE IF EXISTS ONLY public.favorites DROP CONSTRAINT IF EXISTS "PK_890818d27523748dd36a4d1bdc8";
ALTER TABLE IF EXISTS ONLY public.promotion_products DROP CONSTRAINT IF EXISTS "PK_76f2ca2689c86075df027a14e3a";
ALTER TABLE IF EXISTS ONLY public.orders DROP CONSTRAINT IF EXISTS "PK_710e2d4957aa5878dfe94e4ac2f";
ALTER TABLE IF EXISTS ONLY public.cart_items DROP CONSTRAINT IF EXISTS "PK_6fccf5ec03c172d27a28a82928b";
ALTER TABLE IF EXISTS ONLY public.groups DROP CONSTRAINT IF EXISTS "PK_659d1483316afb28afd3a90646e";
ALTER TABLE IF EXISTS ONLY public.promotion_usage_logs DROP CONSTRAINT IF EXISTS "PK_5202a15622015b803bc604f7d63";
ALTER TABLE IF EXISTS ONLY public.tags_products_products DROP CONSTRAINT IF EXISTS "PK_422c61af64d7e12f7d95acd9d14";
ALTER TABLE IF EXISTS ONLY public.read_progress DROP CONSTRAINT IF EXISTS "PK_3b42480dafe84127d909952e5e0";
ALTER TABLE IF EXISTS ONLY public.promotions DROP CONSTRAINT IF EXISTS "PK_380cecbbe3ac11f0e5a7c452c34";
ALTER TABLE IF EXISTS ONLY public.promotion_categories DROP CONSTRAINT IF EXISTS "PK_27c8ed0529a4383d6301bfe4585";
ALTER TABLE IF EXISTS ONLY public.categories DROP CONSTRAINT IF EXISTS "PK_24dbc6126a28ff948da33e97d3b";
ALTER TABLE IF EXISTS ONLY public.reviews DROP CONSTRAINT IF EXISTS "PK_231ae565c273ee700b283f15c1d";
ALTER TABLE IF EXISTS ONLY public.users_groups_groups DROP CONSTRAINT IF EXISTS "PK_1cf09013aa7a345778eaeb5a421";
ALTER TABLE IF EXISTS ONLY public.payments DROP CONSTRAINT IF EXISTS "PK_197ab7af18c93fbb0c9b28b4a59";
ALTER TABLE IF EXISTS ONLY public.verification_codes DROP CONSTRAINT IF EXISTS "PK_18741b6b8bf1680dbf5057421d7";
ALTER TABLE IF EXISTS ONLY public.products DROP CONSTRAINT IF EXISTS "PK_0806c755e0aca124e67c0cf6d7d";
ALTER TABLE IF EXISTS ONLY public.order_items DROP CONSTRAINT IF EXISTS "PK_005269d8574e6fac0493715c308";
ALTER TABLE IF EXISTS public.permissions ALTER COLUMN id DROP DEFAULT;
DROP TABLE IF EXISTS public.verification_codes;
DROP TABLE IF EXISTS public.users_groups_groups;
DROP TABLE IF EXISTS public.users;
DROP TABLE IF EXISTS public.tags_products_products;
DROP TABLE IF EXISTS public.tags;
DROP TABLE IF EXISTS public.series;
DROP TABLE IF EXISTS public.reviews;
DROP TABLE IF EXISTS public.read_progress;
DROP TABLE IF EXISTS public.promotions;
DROP TABLE IF EXISTS public.promotion_usage_logs;
DROP TABLE IF EXISTS public.promotion_rules;
DROP TABLE IF EXISTS public.promotion_products;
DROP TABLE IF EXISTS public.promotion_categories;
DROP TABLE IF EXISTS public.products;
DROP SEQUENCE IF EXISTS public.permissions_id_seq;
DROP TABLE IF EXISTS public.permissions;
DROP TABLE IF EXISTS public.payments;
DROP TABLE IF EXISTS public.orders;
DROP TABLE IF EXISTS public.order_items;
DROP TABLE IF EXISTS public.groups_permissions_permissions;
DROP TABLE IF EXISTS public.groups;
DROP TABLE IF EXISTS public.favorites;
DROP TABLE IF EXISTS public.categories_products_products;
DROP TABLE IF EXISTS public.categories;
DROP TABLE IF EXISTS public.cart_items;
DROP TABLE IF EXISTS public.bundles_products_products;
DROP TABLE IF EXISTS public.bundles;
DROP TABLE IF EXISTS public.authors;
DROP TYPE IF EXISTS public.users_role_enum;
DROP TYPE IF EXISTS public.users_gender_enum;
DROP TYPE IF EXISTS public.promotions_type_enum;
DROP TYPE IF EXISTS public.promotions_status_enum;
DROP EXTENSION IF EXISTS "uuid-ossp";
--
-- Name: uuid-ossp; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA public;


--
-- Name: EXTENSION "uuid-ossp"; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION "uuid-ossp" IS 'generate universally unique identifiers (UUIDs)';


--
-- Name: promotions_status_enum; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.promotions_status_enum AS ENUM (
    'DRAFT',
    'ACTIVE',
    'SCHEDULED',
    'EXPIRED',
    'CANCELLED'
);


ALTER TYPE public.promotions_status_enum OWNER TO postgres;

--
-- Name: promotions_type_enum; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.promotions_type_enum AS ENUM (
    'PERCENTAGE',
    'FIXED_AMOUNT',
    'BUY_X_GET_Y',
    'BUNDLE',
    'FREE_SHIPPING'
);


ALTER TYPE public.promotions_type_enum OWNER TO postgres;

--
-- Name: users_gender_enum; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.users_gender_enum AS ENUM (
    'female',
    'male',
    'other'
);


ALTER TYPE public.users_gender_enum OWNER TO postgres;

--
-- Name: users_role_enum; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.users_role_enum AS ENUM (
    'user',
    'admin',
    'staff',
    'vendor'
);


ALTER TYPE public.users_role_enum OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: authors; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.authors (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    slug character varying NOT NULL,
    name character varying NOT NULL,
    image character varying(512),
    introduction text NOT NULL,
    email character varying(1024),
    "facebookProfile" character varying(1024),
    "youtubeProfile" character varying(1024)
);


ALTER TABLE public.authors OWNER TO postgres;

--
-- Name: bundles; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.bundles (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    slug character varying NOT NULL,
    name character varying NOT NULL,
    discount integer
);


ALTER TABLE public.bundles OWNER TO postgres;

--
-- Name: bundles_products_products; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.bundles_products_products (
    "bundlesId" uuid NOT NULL,
    "productsId" uuid NOT NULL
);


ALTER TABLE public.bundles_products_products OWNER TO postgres;

--
-- Name: cart_items; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.cart_items (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    "userId" uuid NOT NULL,
    type character varying NOT NULL,
    "referenceId" character varying NOT NULL,
    metadata jsonb
);


ALTER TABLE public.cart_items OWNER TO postgres;

--
-- Name: categories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.categories (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    slug character varying NOT NULL,
    name character varying NOT NULL,
    "parentId" uuid,
    description character varying
);


ALTER TABLE public.categories OWNER TO postgres;

--
-- Name: categories_products_products; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.categories_products_products (
    "categoriesId" uuid NOT NULL,
    "productsId" uuid NOT NULL
);


ALTER TABLE public.categories_products_products OWNER TO postgres;

--
-- Name: favorites; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.favorites (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    "userId" uuid NOT NULL,
    type character varying NOT NULL,
    "referenceId" character varying NOT NULL
);


ALTER TABLE public.favorites OWNER TO postgres;

--
-- Name: groups; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.groups (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    name character varying NOT NULL,
    slug character varying NOT NULL
);


ALTER TABLE public.groups OWNER TO postgres;

--
-- Name: groups_permissions_permissions; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.groups_permissions_permissions (
    "groupsId" uuid NOT NULL,
    "permissionsId" integer NOT NULL
);


ALTER TABLE public.groups_permissions_permissions OWNER TO postgres;

--
-- Name: order_items; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.order_items (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    "orderId" uuid NOT NULL,
    type character varying NOT NULL,
    "referenceId" uuid NOT NULL,
    price numeric(10,2) NOT NULL
);


ALTER TABLE public.order_items OWNER TO postgres;

--
-- Name: orders; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.orders (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    status character varying DEFAULT 'PENDING'::character varying NOT NULL,
    note character varying,
    "lastDigits" character varying NOT NULL,
    "userId" uuid NOT NULL,
    metadata jsonb
);


ALTER TABLE public.orders OWNER TO postgres;

--
-- Name: payments; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.payments (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    "orderId" uuid NOT NULL,
    amount numeric(10,2) NOT NULL,
    currency character varying NOT NULL,
    provider character varying NOT NULL,
    "payUrl" character varying NOT NULL,
    deeplink character varying,
    "qrCodeUrl" character varying,
    "deeplinkMiniApp" character varying,
    status character varying DEFAULT 'PENDING'::character varying,
    metadata jsonb
);


ALTER TABLE public.payments OWNER TO postgres;

--
-- Name: permissions; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.permissions (
    id integer NOT NULL,
    slug character varying NOT NULL,
    name character varying NOT NULL
);


ALTER TABLE public.permissions OWNER TO postgres;

--
-- Name: permissions_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.permissions_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.permissions_id_seq OWNER TO postgres;

--
-- Name: permissions_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.permissions_id_seq OWNED BY public.permissions.id;


--
-- Name: products; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.products (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    slug character varying NOT NULL,
    name character varying NOT NULL,
    thumbnail character varying NOT NULL,
    summary character varying NOT NULL,
    description text NOT NULL,
    price integer NOT NULL,
    "originalPrice" integer,
    year integer NOT NULL,
    file character varying NOT NULL,
    label character varying,
    "isExclusive" boolean DEFAULT false NOT NULL,
    "seriesId" uuid,
    "authorId" uuid,
    stock integer DEFAULT 0 NOT NULL,
    code character varying,
    publisher character varying,
    "numberOfPages" integer DEFAULT 0 NOT NULL,
    status character varying DEFAULT 'PUBLISHED'::character varying NOT NULL
);


ALTER TABLE public.products OWNER TO postgres;

--
-- Name: promotion_categories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.promotion_categories (
    "promotionsId" uuid NOT NULL,
    "categoriesId" uuid NOT NULL
);


ALTER TABLE public.promotion_categories OWNER TO postgres;

--
-- Name: promotion_products; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.promotion_products (
    "promotionsId" uuid NOT NULL,
    "productsId" uuid NOT NULL
);


ALTER TABLE public.promotion_products OWNER TO postgres;

--
-- Name: promotion_rules; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.promotion_rules (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    user_id character varying,
    order_id character varying,
    discount_amount integer NOT NULL,
    promotion_id uuid
);


ALTER TABLE public.promotion_rules OWNER TO postgres;

--
-- Name: promotion_usage_logs; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.promotion_usage_logs (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    promotion_id uuid NOT NULL,
    user_id character varying,
    order_id uuid,
    discount_amount integer NOT NULL
);


ALTER TABLE public.promotion_usage_logs OWNER TO postgres;

--
-- Name: promotions; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.promotions (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    name character varying(100) NOT NULL,
    code character varying(100) NOT NULL,
    description text,
    type public.promotions_type_enum DEFAULT 'PERCENTAGE'::public.promotions_type_enum NOT NULL,
    value integer NOT NULL,
    valid_from timestamp without time zone,
    valid_to timestamp without time zone,
    usage_limit integer,
    usage_count integer DEFAULT 0 NOT NULL,
    minimum_order_amount integer,
    status public.promotions_status_enum DEFAULT 'ACTIVE'::public.promotions_status_enum NOT NULL,
    is_for_new_customers boolean DEFAULT false NOT NULL,
    is_combinable boolean DEFAULT false NOT NULL
);


ALTER TABLE public.promotions OWNER TO postgres;

--
-- Name: read_progress; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.read_progress (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    "userId" uuid NOT NULL,
    "productId" uuid NOT NULL,
    chapter integer,
    page integer,
    "lastReadAt" timestamp without time zone,
    status character varying DEFAULT 'IN_PROGRESS'::character varying NOT NULL,
    metadata json
);


ALTER TABLE public.read_progress OWNER TO postgres;

--
-- Name: reviews; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.reviews (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    "userId" uuid NOT NULL,
    type character varying NOT NULL,
    "referenceId" character varying NOT NULL,
    rating integer NOT NULL,
    content text NOT NULL
);


ALTER TABLE public.reviews OWNER TO postgres;

--
-- Name: series; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.series (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    name character varying NOT NULL,
    slug character varying NOT NULL,
    description character varying
);


ALTER TABLE public.series OWNER TO postgres;

--
-- Name: tags; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tags (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    slug character varying NOT NULL,
    name character varying NOT NULL
);


ALTER TABLE public.tags OWNER TO postgres;

--
-- Name: tags_products_products; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tags_products_products (
    "tagsId" uuid NOT NULL,
    "productsId" uuid NOT NULL
);


ALTER TABLE public.tags_products_products OWNER TO postgres;

--
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "deletedAt" timestamp without time zone,
    first_name character varying NOT NULL,
    last_name character varying NOT NULL,
    email character varying(255) NOT NULL,
    username character varying(255),
    phone character varying(255),
    dob time without time zone,
    gender public.users_gender_enum DEFAULT 'other'::public.users_gender_enum NOT NULL,
    address character varying(255),
    district character varying(255),
    city character varying(255),
    ward character varying(255),
    avatar character varying(255),
    password character varying(255) NOT NULL,
    email_verified boolean DEFAULT false NOT NULL,
    role public.users_role_enum DEFAULT 'user'::public.users_role_enum NOT NULL
);


ALTER TABLE public.users OWNER TO postgres;

--
-- Name: users_groups_groups; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users_groups_groups (
    "usersId" uuid NOT NULL,
    "groupsId" uuid NOT NULL
);


ALTER TABLE public.users_groups_groups OWNER TO postgres;

--
-- Name: verification_codes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.verification_codes (
    id uuid DEFAULT public.uuid_generate_v4() NOT NULL,
    otp character varying(6) NOT NULL,
    used boolean DEFAULT false NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "userId" uuid
);


ALTER TABLE public.verification_codes OWNER TO postgres;

--
-- Name: permissions id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.permissions ALTER COLUMN id SET DEFAULT nextval('public.permissions_id_seq'::regclass);


--
-- Data for Name: authors; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.authors (id, "createdAt", "updatedAt", "deletedAt", slug, name, image, introduction, email, "facebookProfile", "youtubeProfile") FROM stdin;
731499ec-b4b2-4253-8392-60460eb50e5f	2025-10-07 04:50:59.376279	2025-10-07 04:50:59.376279	\N	nhieu-tac-gia	Nhiều tác giả (biên soạn & tổng hợp)	\N	Nhiều tác giả (biên soạn & tổng hợp)	\N	\N	\N
9e99a8ae-291b-4a2a-b9df-6adbd579aabb	2025-10-07 05:00:04.61846	2025-10-07 05:00:04.61846	\N	cha-giau-cha-ngheo	Robert T. Kiyosaki, Sharon L. Lechter	\N	Robert T. Kiyosaki, Sharon L. Lechter	\N	\N	\N
1b1580e9-658d-4bbf-b82c-caac139c1e15	2025-10-07 05:03:02.560125	2025-10-07 05:03:02.560125	\N	dale-carnegie	Dale Carnegie	\N	Dale Carnegie	\N	\N	\N
c2e4bb84-05cb-4702-bfbe-0800f8713a6d	2025-10-07 05:07:28.523353	2025-10-07 05:07:28.523353	\N	david-schwartz	David J. Schwartz	\N	David J. Schwartz	\N	\N	\N
98fba78a-90ba-4b39-bef4-c9251908f02f	2025-10-07 05:08:54.344059	2025-10-07 05:08:54.344059	\N	viktor-frankl	Viktor E. Frankl	\N	Viktor E. Frankl	\N	\N	\N
269fd6fa-9f69-4f95-8d46-55ea35a78ab7	2025-10-07 05:11:01.51877	2025-10-07 05:11:01.51877	\N	robin-sharma	Robin Sharma	\N	Robin Sharma	\N	\N	\N
ef7dc74e-f029-446a-9540-8e9841083379	2025-10-07 23:18:55.050124	2025-10-07 23:18:55.050124	\N	mark-twain	Mark Twain	\N	Nhà văn Mỹ (1835–1910), bậc thầy trào phúng và hiện thực miền sông nước Mississippi. Tác phẩm tiêu biểu: The Adventures of Tom Sawyer, Adventures of Huckleberry Finn — được xem là nền tảng của văn học Mỹ hiện đại.	\N	\N	\N
41647682-e70c-493f-8a0a-5cf38fc96876	2025-10-07 05:13:48.259079	2025-10-07 05:13:48.259079	\N	keith-ferrazzi	Keith Ferrazzi, Tahl Raz	\N	Keith Ferrazzi,  Tahl Raz		\N	\N
f0f4929c-2522-4d24-b510-313eabed6e33	2025-10-07 05:20:00.440818	2025-10-07 05:20:00.440818	\N	barbara-oakley	Barbara Oakley	\N	Tiến sĩ Kỹ thuật, giáo sư tại Đại học Oakland (Mỹ), nổi tiếng với khóa học Learning How to Learn có hàng triệu học viên toàn cầu.	\N	\N	\N
3efb93c8-9351-469a-8827-2a1d6478ed64	2025-10-07 05:21:29.881461	2025-10-07 05:21:29.881461	\N	fukuzawa-yukichi	Fukuzawa Yukichi	\N	Học giả và nhà cải cách vĩ đại của Nhật Bản thế kỷ XIX, người đặt nền móng cho tư tưởng khai sáng, độc lập và tự do cá nhân tại Nhật.	\N	\N	\N
5889e04e-9c68-4a6c-b488-1a3dc5806a14	2025-10-07 05:24:14.141882	2025-10-07 05:24:14.141882	\N	fumio-sasaki	Fumio Sasaki	\N	Biên tập viên và tác giả người Nhật, biểu tượng của phong trào sống tối giản tại Nhật Bản, được biết đến qua các tác phẩm truyền cảm hứng toàn cầu.	\N	\N	\N
2869d07c-07df-4b12-bcdb-b12428ac0d16	2025-10-07 05:25:42.376049	2025-10-07 05:25:42.376049	\N	esther-jerry-hicks	Esther Hicks & Jerry Hicks	\N	Bộ đôi tác giả – diễn giả nổi tiếng người Mỹ, tiên phong trong việc giới thiệu khái niệm “Law of Attraction” đến hàng triệu độc giả toàn cầu.	\N	\N	\N
18069a28-2f6a-401b-a214-68dcbfa3fc1f	2025-10-07 05:27:20.255274	2025-10-07 05:27:20.255274	\N	takeshi-furukawa	Takeshi Furukawa	\N	Nhà văn và biên tập viên người Nhật, chuyên viết sách truyền cảm hứng về phát triển bản thân, được độc giả trẻ yêu thích bởi phong cách gần gũi và triết lý nhẹ nhàng.	\N	\N	\N
8d06af92-4ef7-4766-a7b8-2b1a1665535a	2025-10-07 05:29:55.438069	2025-10-07 05:29:55.438069	\N	paulo-coelho	Paulo Coelho		Nhà văn Brazil được yêu thích toàn cầu, tác giả của nhiều tác phẩm mang màu sắc tâm linh và triết học. “Nhà giả kim” là tác phẩm đã đưa ông trở thành hiện tượng văn học quốc tế.		\N	\N
cd48556c-371a-4cd9-8753-7ef352719f42	2025-10-07 06:13:34.173252	2025-10-07 06:13:34.173252	\N	albert-rutherford	Albert Rutherford	\N	Nhà nghiên cứu và giảng viên về tâm lý học nhận thức, chuyên viết các sách về tư duy phản biện, logic và tâm lý học hành vi ứng dụng.	\N	\N	\N
88297e9a-6ea2-4fad-a9f8-97682569f5af	2025-10-07 06:15:08.580372	2025-10-07 06:15:08.580372	\N	nguyen-trong-nghia	Nguyễn Trọng Nghĩa	\N	Nhà lãnh đạo, nhà giáo và tác giả Việt Nam, người truyền cảm hứng về giá trị sống, lý tưởng và khát vọng cống hiến cho thanh niên.	\N	\N	\N
4ca2dde0-989b-4856-b2c7-5d46d1949d2d	2025-10-07 06:16:28.342357	2025-10-07 06:16:28.342357	\N	adam-khoo	Adam Khoo	\N	Doanh nhân, tác giả và diễn giả người Singapore, nổi tiếng với các chương trình đào tạo phát triển bản thân và tư duy thành công cho học sinh, sinh viên.	\N	\N	\N
c44770ab-60ef-4c62-af39-e1a8dae9f0b0	2025-10-07 06:18:08.97432	2025-10-07 06:18:08.97432	\N	nguyen-duy-can	Nguyễn Duy Cần	\N	Triết gia, học giả Việt Nam, được mệnh danh là “nhà văn hóa tự học”, tác giả của nhiều tác phẩm triết lý giáo dục nổi tiếng như Cái dũng của thánh nhân, Tự học để thành công.	\N	\N	\N
457280f2-ff8b-48d5-8b08-4c09ee26b9dd	2025-10-07 04:57:57.64541	2025-10-07 04:57:57.64541	\N	tony-buoi-sang	Tony Buổi Sáng	\N	Tác giả Việt Nam ẩn danh, nổi tiếng với phong cách viết dí dỏm và sâu sắc, truyền cảm hứng học hỏi, tư duy toàn cầu và phát triển bản thân cho giới trẻ.	\N	\N	\N
fdbd9330-ae5f-456b-a7d2-517b9983375d	2025-10-07 06:21:57.023921	2025-10-07 06:21:57.023921	\N	daniel-kahneman	Daniel Kahneman	\N	Nhà tâm lý học người Mỹ gốc Israel, đạt giải Nobel Kinh tế 2002 nhờ công trình về tâm lý học hành vi và ra quyết định.	\N	\N	\N
7db39eb4-a1ab-41b7-9cf8-0a03c01df019	2025-10-07 06:24:07.560408	2025-10-07 06:24:07.560408	\N	rosie-nguyen	Rosie Nguyễn	\N	Tác giả, blogger và diễn giả truyền cảm hứng cho giới trẻ Việt Nam, được biết đến qua các tác phẩm về phát triển bản thân và hành trình khám phá cuộc sống.	\N	\N	\N
823d503b-e3aa-4a25-bcc5-150b5e11cc16	2025-10-07 06:57:26.122652	2025-10-07 06:57:26.122652	\N	charles-duhigg	Charles Duhigg	\N	Nhà báo đoạt giải Pulitzer, tác giả các sách bán chạy về năng suất và hành vi (The Power of Habit, Smarter Faster Better). Duhigg nổi tiếng với khả năng kết nối nghiên cứu khoa học với ứng dụng thực tế trong công việc và đời sống.	\N	\N	\N
c174e1c2-dd2e-48ea-b6f2-df31ffdc2954	2025-10-07 21:59:22.969056	2025-10-07 21:59:22.969056	\N	to-hoai	Tô Hoài	\N	Nhà văn lớn của văn học Việt Nam hiện đại, nổi tiếng với tác phẩm thiếu nhi và truyện đồng thoại; ngòi bút tinh tế, giàu chất đời thường.	\N	\N	\N
7d4575d8-417b-4a6b-bc57-bc95451a48f9	2025-10-07 22:02:34.818422	2025-10-07 22:02:34.818422	\N	antoine-de-saint-exupery	Antoine de Saint-Exupéry	\N	Phi công, nhà văn Pháp; tác giả của kiệt tác thiếu nhi – triết lý “The Little Prince”, được dịch ra hơn 300 ngôn ngữ.	\N	\N	\N
c893a27f-4cd0-482f-9935-c16a641c50af	2025-10-07 22:05:19.870247	2025-10-07 22:05:19.870247	\N	nhieu-tac-gia-lich-su-bang-tranh	Ban biên soạn NXB Kim Đồng	\N	Nhóm biên soạn – minh họa chuyên trách dòng sách lịch sử thiếu nhi, chuẩn hóa nội dung, trực quan, dễ tiếp cận.	\N	\N	\N
f591cb36-59b6-4a04-adc6-8bf68174337b	2025-10-07 22:21:08.147946	2025-10-07 22:21:08.147946	\N	nhieu-tac-gia-dan-gian	Nhiều tác giả dân gian Việt Nam	\N	Tuyển truyện dân gian truyền miệng, được sưu tầm – hiệu đính và minh hoạ lại cho độc giả hiện đại, giữ tinh thần hóm hỉnh – thâm thuý của văn học dân gian Việt.	\N	\N	\N
331f017c-dd49-4fb5-9460-db45aed570f7	2025-10-07 22:22:44.925431	2025-10-07 22:22:44.925431	\N	lewis-carroll	Lewis Carroll	\N	Nhà văn, nhà toán học người Anh (1832–1898), nổi tiếng với lối viết chơi chữ – nghịch lý, tác giả của hai tác phẩm kinh điển về Alice.	\N	\N	\N
95f8dbf7-91bf-463f-8c5f-83b7db7ab76a	2025-10-07 23:24:12.439254	2025-10-07 23:24:12.439254	\N	lucy-maud-montgomery	L. M. Montgomery	\N	Nữ nhà văn Canada (1874–1942), nổi tiếng với loạt truyện về Anne Shirley; tác phẩm đề cao tình bạn, gia đình và vẻ đẹp bình dị của đời sống.	\N	\N	\N
1055fcb1-fc27-420d-bd5c-781d8de1c45c	2025-10-07 23:25:45.286633	2025-10-07 23:25:45.286633	\N	aleksandr-grin	Alexander Grin	\N	Nhà văn Nga (1880–1932), tiêu biểu cho khuynh hướng lãng mạn với những thế giới mộng mơ và huyền ảo; “Scarlet Sails” là tác phẩm nổi tiếng nhất.	\N	\N	\N
82da5265-8819-4e03-8d9a-943005fd7824	2025-10-07 23:28:02.816733	2025-10-07 23:28:02.816733	\N	jose-mauro-de-vasconcelos	José Mauro de Vasconcelos	\N	Nhà văn Brazil (1920–1984), nổi tiếng với các tác phẩm về tuổi thơ và nhân phẩm; văn phong giản dị, chân thành.	\N	\N	\N
98de6fe2-456c-48fc-ad25-f39f50276a7c	2025-10-07 23:29:36.125417	2025-10-07 23:29:36.125417	\N	e-b-white	E. B. White		Nhà văn – ký giả Mỹ (1899–1985), tác giả các tác phẩm thiếu nhi kinh điển như Charlotte’s Web, Stuart Little; văn phong tinh tế, nhân hậu.			\N
0307a4d4-0480-4e91-85aa-dc7a3edcea5d	2025-10-07 23:31:09.452275	2025-10-07 23:31:09.452275	\N	andrea-hirata	Andrea Hirata	 nổi tiếng toàn cầu với Laskar Pelangi; tác phẩm đề cao giáo dục	Nhà văn Indonesia, nổi tiếng toàn cầu với Laskar Pelangi; tác phẩm đề cao giáo dục, nghị lực và khát vọng vươn lên.	 nghị lực và khát vọng vươn lên.	\N	\N
23aca654-b594-4fc3-8b16-3a5c67fe5da7	2025-10-07 23:32:50.629708	2025-10-07 23:32:50.629708	\N	leo-tolstoy	Lev (Leo) Tolstoy	\N	Đại văn hào Nga (1828–1910), tác giả của những kiệt tác như War and Peace, Anna Karenina; tư tưởng nhân đạo, hiện thực sâu sắc.	\N	\N	\N
94304e9e-f428-48b2-a2ee-f2e892b1ec01	2025-10-07 23:44:10.173867	2025-10-07 23:44:10.173867	\N	luis-sepulveda	Luis Sepúlveda	\N	Nhà văn – nhà báo Chile (1949–2020), nổi tiếng với những truyện ngắn và tiểu thuyết giàu nhân văn, quan tâm đến môi trường và công bằng xã hội.	\N	\N	\N
f0d1a7a6-2b73-49d6-b492-0a7e7f447225	2025-10-07 23:45:34.232404	2025-10-07 23:45:34.232404	\N	kate-dicamillo	Kate DiCamillo	\N	Tác giả Mỹ đoạt Newbery Medal, nổi tiếng với các tác phẩm thiếu nhi nhân hậu và giàu chất thơ (Because of Winn-Dixie, The Tale of Despereaux).	\N	\N	\N
ce1b9c15-bedc-48b6-b83e-9c6c46c02a15	2025-10-07 23:47:36.372098	2025-10-07 23:47:36.372098	\N	keigo-higashino	Keigo Higashino	\N	Nhà văn Nhật đương đại ăn khách, bậc thầy trinh thám – nhân văn; tác phẩm kết hợp mạch truyện cuốn hút với suy tư về con người.	\N	\N	\N
2147821d-4d63-4cad-82f6-1ccb2f38a4f4	2025-10-07 23:48:47.902288	2025-10-07 23:48:47.902288	\N	jules-verne	Jules Verne	\N	“Cha đẻ khoa học viễn tưởng” người Pháp (1828–1905), tác giả loạt phiêu lưu khoa học kinh điển (Around the World in 80 Days, Journey to the Center of the Earth).	\N	\N	\N
fd25cd3a-4fdd-4294-8066-8134e191a5c3	2025-10-07 23:50:04.761729	2025-10-07 23:50:04.761729	\N	roald-dahl	Roald Dahl	\N	Nhà văn thiếu nhi Anh – Na Uy (1916–1990), bậc thầy kể chuyện tinh nghịch và giàu trí tưởng tượng (Matilda, Charlie and the Chocolate Factory).	\N	\N	\N
293dd053-07d3-4da0-8194-5851539fc66e	2025-10-07 23:51:20.874746	2025-10-07 23:51:20.874746	\N	hector-malot	Hector Malot	\N	Nhà văn Pháp (1830–1907), nổi tiếng với các tiểu thuyết nhân văn về tuổi thơ và gia đình; Sans Famille là tác phẩm tiêu biểu nhất.	\N	\N	\N
84385144-f2ea-411a-9608-612db1b202cb	2025-10-07 23:52:54.851187	2025-10-07 23:52:54.851187	\N	frances-hodgson-burnett	Frances Hodgson Burnett	\N	Nữ nhà văn Anh – Mỹ (1849–1924), tác giả các tác phẩm thiếu nhi kinh điển The Secret Garden, A Little Princess, Little Lord Fauntleroy.	\N	\N	\N
da9d8599-1e30-4e9b-a377-784380e2ef7b	2025-10-08 07:27:36.959298	2025-10-08 07:27:36.959298	\N	son-tung-nha-van	Sơn Tùng	\N	Nhà văn Việt Nam (1928–2021), nổi tiếng với mảng tiểu thuyết – ký về Chủ tịch Hồ Chí Minh và lịch sử cận đại, văn phong dung dị, giàu dữ kiện.	\N	\N	\N
4d4efed8-3994-47f6-a817-164fa7366c4a	2025-10-08 07:30:37.026837	2025-10-08 07:30:37.026837	\N	nguyen-nhat-anh	Nguyễn Nhật Ánh	\N	Nhà văn best-seller của văn học thiếu nhi Việt Nam, nổi bật với giọng kể hồn hậu và sâu sắc; nhiều tác phẩm được chuyển thể điện ảnh.	\N	\N	\N
dccf4c33-bbea-474e-aa2e-cbb73273f16e	2025-10-08 07:32:02.734066	2025-10-08 07:32:02.734066	\N	doan-gioi	Đoàn Giỏi	\N	Nhà văn Nam Bộ (1925–1989), tác giả của nhiều tác phẩm về thiên nhiên – con người phương Nam; văn phong khoáng đạt, đậm bản sắc vùng đất.	\N	\N	\N
1c90709c-6657-4121-9e9c-ac334b9e13d6	2025-10-08 07:33:32.975488	2025-10-08 07:33:32.975488	\N	thach-lam	Thạch Lam	\N	Nhà văn Tự Lực văn đoàn (1910–1942), bút pháp trữ tình, tinh tế; tác phẩm tiêu biểu: Gió đầu mùa, Nắng trong vườn, Hà Nội băm sáu phố phường.	\N	\N	\N
1f33e12a-099b-40e7-998d-26df262ff470	2025-10-08 07:29:03.294557	2025-10-08 07:29:03.294557	\N	nam-cao	Nam Cao	\N	Bậc thầy truyện ngắn hiện thực – nhân đạo; văn phong sắc sảo, đi sâu tâm lý, phơi bày số phận nhỏ bé trong xã hội cũ.	\N	\N	\N
f1dff6ec-3f22-4a35-bea1-993dc1004ddf	2025-10-08 07:36:52.850215	2025-10-08 07:36:52.850215	\N	nguyen-thi	Nguyễn Thi	\N	Nhà văn Nam Bộ (1938–1968), bút danh của Nguyễn Ngọc Tấn; nổi tiếng với các tác phẩm về con người miền Nam trong kháng chiến, ngôn ngữ giàu sức sống.	\N	\N	\N
0ee6317a-ab24-42f0-8e3f-1ba89d5f804b	2025-10-08 07:40:19.462495	2025-10-08 07:40:19.462495	\N	dang-thuy-tram	Đặng Thùy Trâm	\N	Bác sĩ, liệt sĩ, tác giả cuốn nhật ký nổi tiếng ghi lại những năm tháng chiến đấu tại chiến trường miền Trung Việt Nam (1942–1970).	\N	\N	\N
149a8e42-af9a-43e4-a122-cd557e884a69	2025-10-08 07:41:32.614627	2025-10-08 07:41:32.614627	\N	nguyen-hong	Nguyên Hồng	\N	Nhà văn hiện thực Việt Nam (1918–1982), nổi tiếng với các tác phẩm viết về người nghèo, phụ nữ và trẻ em; giàu lòng nhân đạo, thương cảm sâu sắc.	\N	\N	\N
42e72d0b-8aa9-4192-901c-2bb889b42fda	2025-10-08 07:43:23.976055	2025-10-08 07:43:23.976055	\N	bao-ninh	Bảo Ninh	\N	Nhà văn Việt Nam (sinh 1952), cựu chiến binh, nổi tiếng với tiểu thuyết Nỗi buồn chiến tranh – một trong những tác phẩm tiêu biểu phản ánh hậu chiến.	\N	\N	\N
700b1699-c08e-4458-ba68-5769240cb279	2025-10-08 07:44:34.413086	2025-10-08 07:44:34.413086	\N	vu-trong-phung	Vũ Trọng Phụng	\N	Nhà văn hiện thực trào phúng (1912–1939), tác giả của Số đỏ, Giông tố, Vỡ đê; văn phong táo bạo, sắc bén, giàu tính châm biếm xã hội.	\N	\N	\N
9f374860-b84b-4dd4-8abd-7e54a914ee63	2025-10-08 07:47:27.467815	2025-10-08 07:47:27.467815	\N	ngo-tat-to	Ngô Tất Tố	\N	Nhà văn, nhà báo, học giả (1894–1954), tiên phong của văn học hiện thực phê phán Việt Nam, tác giả Tắt đèn, Lều chõng.	\N	\N	\N
ef717beb-8c57-4283-b8d8-899b25974c45	2025-10-08 07:49:38.480359	2025-10-08 07:49:38.480359	\N	phung-quan	Phùng Quán	\N	Nhà văn Việt Nam (1932–1995), nổi tiếng với các tác phẩm về chiến tranh, tuổi trẻ và lòng trung thực. Tuổi thơ dữ dội là kiệt tác của ông, được chuyển thể thành phim cùng tên.	\N	\N	\N
632aaf7b-af2c-4139-8697-ad57f5fd1d95	2025-10-08 07:50:49.75002	2025-10-08 07:50:49.75002	\N	duy-khan	Duy Khán	\N	Nhà văn, nhà báo Việt Nam (1934–1993), có phong cách viết tinh tế, nhân hậu. Tuổi thơ im lặng là tác phẩm tiêu biểu nhất, giàu chất tự sự và trữ tình.	\N	\N	\N
496b3498-61f1-44dc-9531-b9b1b348ce1c	2025-10-08 07:51:56.954741	2025-10-08 07:51:56.954741	\N	nguyen-tuan	Nguyễn Tuân	\N	Nhà văn lớn của Việt Nam (1910–1987), bậc thầy ngôn ngữ và phong cách, nổi tiếng với các tác phẩm như Vang bóng một thời, Chữ người tử tù, Sông Đà.	\N	\N	\N
\.


--
-- Data for Name: bundles; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.bundles (id, "createdAt", "updatedAt", "deletedAt", slug, name, discount) FROM stdin;
\.


--
-- Data for Name: bundles_products_products; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.bundles_products_products ("bundlesId", "productsId") FROM stdin;
\.


--
-- Data for Name: cart_items; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.cart_items (id, "createdAt", "updatedAt", "deletedAt", "userId", type, "referenceId", metadata) FROM stdin;
ca40460d-68e7-413b-8a10-dde1de8625d2	2025-09-30 13:00:06.442813	2025-09-30 13:00:06.442813	\N	b85f96a4-b130-4f00-86fe-849f04d4a57b	product	3c3d4f83-f3ea-4fe4-8a54-1d544226cb07	\N
\.


--
-- Data for Name: categories; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.categories (id, "createdAt", "updatedAt", "deletedAt", slug, name, "parentId", description) FROM stdin;
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	2025-10-07 04:15:35.470483	2025-10-07 04:15:35.470483	\N	self-help	Sách Self-help	\N	Khám phá những cuốn sách giúp bạn phát triển bản thân, nâng cao kỹ năng sống, tư duy tích cực và cân bằng cảm xúc. Dòng sách Self-help truyền cảm hứng để bạn trở thành phiên bản tốt nhất của chính mình — từ quản lý thời gian, kiểm soát cảm xúc, đến nghệ thuật hạnh phúc và thành công bền vững.
74b63d90-f20d-4e95-a1da-405c55448b7d	2025-10-07 22:25:05.307564	2025-10-07 22:25:05.307564	\N	lich-su-viet-nam	Lịch sử Việt Nam	\N	Lịch sử Việt Nam là danh mục tập hợp những tác phẩm tái hiện quá trình dựng nước và giữ nước của dân tộc qua các thời kỳ. Sách giúp bạn hiểu rõ cội nguồn, tự hào về truyền thống anh hùng và bồi dưỡng lòng yêu nước thông qua câu chuyện, nhân vật và sự kiện lịch sử tiêu biểu.\n
303de61b-e5a3-4a38-8172-88ed455333a2	2025-10-07 04:16:36.66825	2025-10-07 04:16:36.66825	\N	van-hoc-viet-nam	Văn học Việt Nam	\N	Trân trọng tinh hoa ngôn từ và giá trị văn hóa dân tộc qua các tác phẩm văn học Việt Nam. Dòng sách này mang đến cho độc giả những câu chuyện thấm đẫm bản sắc Việt, phản ánh tâm hồn, lịch sử và đời sống của con người qua nhiều thế hệ — từ văn học cổ điển đến hiện đại.
bc50ed61-2136-476e-91f2-6f2adbb34a18	2025-10-07 22:28:01.960725	2025-10-07 22:28:01.960725	\N	van-hoc-nuoc-ngoai	Văn học Nước ngoài	\N	Văn học Nước ngoài là danh mục tuyển chọn những tác phẩm kinh điển và hiện đại đến từ nhiều quốc gia, phản ánh đa dạng nền văn hóa và tư tưởng nhân loại. Sách giúp bạn mở rộng thế giới quan, cảm nhận chiều sâu tâm hồn con người và khám phá những giá trị nghệ thuật vượt thời gian.
\.


--
-- Data for Name: categories_products_products; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.categories_products_products ("categoriesId", "productsId") FROM stdin;
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	ea98325b-dc75-4810-a7f2-858c65cae8bc
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	3860693b-cd98-473e-8f27-43f2eff6de66
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	be59beba-eeeb-454f-86d4-8b6a38140573
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	5dc1d124-c30c-4958-bf6f-c09d701c5b4b
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	be23f0e3-84cb-4fb3-aaa8-9bcb8693ec69
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	3e0cc37e-1f66-4f99-8db8-8abbff446a8d
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	9ba584b9-d158-4b4c-9c90-f10ebfeb6095
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	5337a637-b9a4-4e4b-81d6-60b6f197acd7
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	764e8d5d-8d00-4d27-aa42-bac1c3c4f38d
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	1372c894-58ea-4c42-a5f1-fd9cb7c060ed
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	ef5abdbc-ed50-4912-88f5-7bb549dd6194
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	ce737755-6c67-41b9-9495-5177bddafc4c
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	794c4db8-8572-489c-87c6-6d22b9f746eb
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	64a6aceb-6a27-4e79-a826-d2d18cb5219d
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	d4399c37-08f6-4558-afcf-1cd1dd1fc217
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	3ddf8331-c103-44ac-bf41-37a1d92395f8
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	95e1f346-923b-4956-96fa-af7ce2717eda
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	d56d3f3a-0f7a-4301-b3ef-e046e325132a
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	ee924371-afe9-44b6-a9d0-e3e20bdd6030
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	8e75ea50-9da3-4c2c-a455-d570ea7415ca
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	4ad4cb0b-1ce4-400f-bbfb-f5fe07bcf203
e5b7fd81-d8f8-4d44-95a8-7d2be75a77e6	d41bb898-6771-434c-bf49-c7c7c81853e7
74b63d90-f20d-4e95-a1da-405c55448b7d	2fcbbf24-37a9-4ccd-9551-291683cd6e50
74b63d90-f20d-4e95-a1da-405c55448b7d	c15021d9-7d26-48ba-9494-56ca63dca74f
74b63d90-f20d-4e95-a1da-405c55448b7d	0969920b-5282-409a-86e5-d71f3eac3eb3
74b63d90-f20d-4e95-a1da-405c55448b7d	a0c2e4e6-1db6-4ab5-b944-15f5cd1e0db2
74b63d90-f20d-4e95-a1da-405c55448b7d	05cae035-bc8e-4992-83e4-b72481433221
74b63d90-f20d-4e95-a1da-405c55448b7d	79a6ec6b-8add-440b-9b33-7505b90a9443
74b63d90-f20d-4e95-a1da-405c55448b7d	c50cc72f-95c6-406c-bf84-5486a6e0e110
74b63d90-f20d-4e95-a1da-405c55448b7d	e7fb1201-530c-4813-95ce-349587205765
303de61b-e5a3-4a38-8172-88ed455333a2	4c8430de-26dc-467c-96e1-bdde6f935960
bc50ed61-2136-476e-91f2-6f2adbb34a18	f767478d-171a-4edf-b1b8-949dcb1069f6
bc50ed61-2136-476e-91f2-6f2adbb34a18	ed1d70b9-9338-4d79-a349-7b837b993769
303de61b-e5a3-4a38-8172-88ed455333a2	f400893f-01f9-45ec-84c2-7c7ff52b2021
bc50ed61-2136-476e-91f2-6f2adbb34a18	61c1e2d0-a6f1-4b83-9c9d-aac7a4a3414f
bc50ed61-2136-476e-91f2-6f2adbb34a18	e7d92a61-7e51-40c5-8347-537e4c59b40d
bc50ed61-2136-476e-91f2-6f2adbb34a18	a7c8018f-4889-4792-9daf-773554cb7153
bc50ed61-2136-476e-91f2-6f2adbb34a18	3fb0582f-d511-4fbf-b375-f1108ceb648c
bc50ed61-2136-476e-91f2-6f2adbb34a18	0562bd95-7f63-49d3-9a00-1b30c621f64e
bc50ed61-2136-476e-91f2-6f2adbb34a18	893cc426-9df0-4fef-a6c7-4a98c642623e
bc50ed61-2136-476e-91f2-6f2adbb34a18	7228aeda-482b-4fa7-81c2-1ef0c82b7879
bc50ed61-2136-476e-91f2-6f2adbb34a18	437a64d0-6b3f-4927-b21b-1563049a8e0c
bc50ed61-2136-476e-91f2-6f2adbb34a18	7e3dc4df-f40e-49f9-a4c2-e86da793c2f1
bc50ed61-2136-476e-91f2-6f2adbb34a18	e551d3cd-e7f8-438a-ba47-40cb56f77690
bc50ed61-2136-476e-91f2-6f2adbb34a18	723391c1-d0d8-4c18-8144-00e09dba6488
bc50ed61-2136-476e-91f2-6f2adbb34a18	e86348f3-a2ae-4c96-9efe-be3c94641acc
bc50ed61-2136-476e-91f2-6f2adbb34a18	f377eeef-f0b2-407e-8e09-6d9c44ac9b0a
bc50ed61-2136-476e-91f2-6f2adbb34a18	1e72acbc-e660-4599-a22a-af0b127de9c8
303de61b-e5a3-4a38-8172-88ed455333a2	ea8d3f41-1255-4b97-a939-27491c43adc1
303de61b-e5a3-4a38-8172-88ed455333a2	568d28cf-4e04-48f5-bd1f-284048ef2d97
303de61b-e5a3-4a38-8172-88ed455333a2	19028008-1772-4201-9242-7ddc0a64d2f8
303de61b-e5a3-4a38-8172-88ed455333a2	dae7274f-8c8f-476b-b762-f814c3753cda
303de61b-e5a3-4a38-8172-88ed455333a2	f7eea820-998f-4a95-9c66-b2912dcee70a
303de61b-e5a3-4a38-8172-88ed455333a2	b74a2815-251a-4605-81a5-65eaf84236a6
303de61b-e5a3-4a38-8172-88ed455333a2	babfd670-0c6d-4c50-8cff-1b7790064a67
303de61b-e5a3-4a38-8172-88ed455333a2	9c1503d8-5de9-4905-a242-edf69a98a589
303de61b-e5a3-4a38-8172-88ed455333a2	a88ee32c-8118-4f8c-8ea3-767a8fbba65c
303de61b-e5a3-4a38-8172-88ed455333a2	c171a723-5d27-4fe5-8779-77d06375871d
303de61b-e5a3-4a38-8172-88ed455333a2	02e94886-bbec-4e3b-8633-85d09af26a8f
303de61b-e5a3-4a38-8172-88ed455333a2	f5b8e018-821f-49b2-aba0-638096296398
303de61b-e5a3-4a38-8172-88ed455333a2	fa1c3f38-b20a-4656-aca5-2d7684525c41
303de61b-e5a3-4a38-8172-88ed455333a2	ec2b16b1-4dba-4fbe-aaf2-d5bda92c23c1
303de61b-e5a3-4a38-8172-88ed455333a2	f9bbf57d-cde5-47e2-a052-f694a866f5a7
303de61b-e5a3-4a38-8172-88ed455333a2	e2bdc225-87e3-4702-877a-c2b3217af1a5
\.


--
-- Data for Name: favorites; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.favorites (id, "createdAt", "updatedAt", "deletedAt", "userId", type, "referenceId") FROM stdin;
9d4aae0e-41ff-47d4-b17a-1ccaf0c245b3	2025-10-07 16:24:17.294991	2025-10-07 16:33:49.444475	\N	8e1bdd23-c1cc-45d2-9f1c-f5033fc6cc14	product	be59beba-eeeb-454f-86d4-8b6a38140573
455cb112-43d3-436d-933a-2078cdd42e39	2025-10-07 18:16:29.451028	2025-10-07 18:16:37.721305	\N	8e1bdd23-c1cc-45d2-9f1c-f5033fc6cc14	product	4ad4cb0b-1ce4-400f-bbfb-f5fe07bcf203
8d36cb4f-ce6d-4aa6-bb9e-8101dc854789	2025-10-07 20:57:30.133313	2025-10-07 20:57:30.133313	\N	8e1bdd23-c1cc-45d2-9f1c-f5033fc6cc14	product	3ddf8331-c103-44ac-bf41-37a1d92395f8
\.


--
-- Data for Name: groups; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.groups (id, "createdAt", "updatedAt", "deletedAt", name, slug) FROM stdin;
\.


--
-- Data for Name: groups_permissions_permissions; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.groups_permissions_permissions ("groupsId", "permissionsId") FROM stdin;
\.


--
-- Data for Name: order_items; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.order_items (id, "createdAt", "updatedAt", "deletedAt", "orderId", type, "referenceId", price) FROM stdin;
\.


--
-- Data for Name: orders; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.orders (id, "createdAt", "updatedAt", "deletedAt", status, note, "lastDigits", "userId", metadata) FROM stdin;
\.


--
-- Data for Name: payments; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.payments (id, "createdAt", "updatedAt", "deletedAt", "orderId", amount, currency, provider, "payUrl", deeplink, "qrCodeUrl", "deeplinkMiniApp", status, metadata) FROM stdin;
\.


--
-- Data for Name: permissions; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.permissions (id, slug, name) FROM stdin;
1	create_order	Create Order
2	edit_order	Edit Order
3	delete_order	Delete Order
4	create_staff	Create Staff
5	edit_staff	Edit Staff
6	delete_staff	Delete Staff
\.


--
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.products (id, "createdAt", "updatedAt", "deletedAt", slug, name, thumbnail, summary, description, price, "originalPrice", year, file, label, "isExclusive", "seriesId", "authorId", stock, code, publisher, "numberOfPages", status) FROM stdin;
fa1c3f38-b20a-4656-aca5-2d7684525c41	2025-10-08 07:52:16.612978	2025-10-08 07:52:16.612978	\N	tuoi-tho-du-doi	Tuổi thơ dữ dội	https://product.hstatic.net/200000343865/product/tuoi-tho-du-doi_tap-1---tb-2023_37610d8b4cd0453aa96ab4f7873defee.png	Tiểu thuyết thiếu nhi kinh điển của Phùng Quán kể về những thiếu niên tham gia kháng chiến chống Pháp ở Huế, chan chứa tinh thần quả cảm, tình đồng đội và lý tưởng tuổi trẻ.	<section>\n  <h2>Tuổi thơ dữ dội</h2>\n  <p>\n    Lấy bối cảnh chiến khu Trị – Thiên thời kháng chiến chống Pháp, tác phẩm khắc họa những cậu bé thiếu niên như <strong>Mừng</strong>, <strong>Quỳnh sơn ca</strong>, <strong>Lượm</strong>... \n    cùng chiến đấu vì Tổ quốc. Qua trang viết chân thực và xúc động, <em>Phùng Quán</em> ca ngợi tinh thần dũng cảm, lòng trung thành và khát vọng tự do của thế hệ trẻ trong chiến tranh.\n  </p>\n  <ul>\n    <li>Tác phẩm thiếu nhi mang đậm giá trị lịch sử và nhân văn.</li>\n    <li>Văn phong trong sáng, giàu cảm xúc, kết hợp miêu tả – tự sự sinh động.</li>\n    <li>Là một trong những tiểu thuyết thiếu nhi Việt Nam được yêu thích nhất mọi thời đại.</li>\n  </ul>\n</section>\n	79000	99000	2020	tuoi-tho-du-doi.epub	\N	f	\N	ef717beb-8c57-4283-b8d8-899b25974c45	0	\N	NXB Kim Đồng	520	PUBLISHED
ec2b16b1-4dba-4fbe-aaf2-d5bda92c23c1	2025-10-08 07:52:16.612978	2025-10-08 07:52:16.612978	\N	tuoi-tho-im-lang	Tuổi thơ im lặng	https://product.hstatic.net/200000343865/product/tuoi-tho-im-lang_bia-1_c6658c2087894188bb16da2e8b2ef8c1_a880a2f6d7314404a4765e32166dcb8f.jpg	Tập hồi ký của Duy Khán viết bằng giọng kể dung dị, sâu lắng, tái hiện tuổi thơ nghèo khó mà trong sáng, đượm tình quê và tình người.	<section>\n  <h2>Tuổi thơ im lặng</h2>\n  <p>\n    Qua ký ức tuổi thơ ở làng quê Bắc Bộ, <em>Duy Khán</em> kể về mẹ, về người thầy, về bạn bè, \n    về những năm tháng đói nghèo nhưng chan chứa yêu thương. Mỗi câu chuyện nhỏ là một lát cắt đời thường, \n    là nỗi nhớ, nỗi thương và lòng biết ơn sâu sắc với cội nguồn.\n  </p>\n  <ul>\n    <li>Giọng văn nhẹ nhàng, thấm thía, mang chất thơ.</li>\n    <li>Khơi gợi ký ức và tình cảm gia đình, quê hương.</li>\n    <li>Được đưa vào giảng dạy trong chương trình Ngữ văn phổ thông.</li>\n  </ul>\n</section>\n	79000	99000	2019	tuoi-tho-lang-im.epub	\N	f	\N	632aaf7b-af2c-4139-8697-ad57f5fd1d95	0	\N	NXB Kim Đồng	240	PUBLISHED
f5b8e018-821f-49b2-aba0-638096296398	2025-10-08 07:52:16.612978	2025-10-08 07:52:16.612978	\N	tat-den	Tắt đèn	https://307a0e78.vws.vegacdn.vn/view/v2/image/img.fm_audio_book/0/0/0/836.jpg?v=2&w=480&h=700	Kiệt tác hiện thực phê phán của Ngô Tất Tố, kể về chị Dậu – người phụ nữ nông dân kiên cường chống lại bất công phong kiến, biểu tượng cho sức mạnh con người nghèo khổ.	<section>\n  <h2>Tắt đèn</h2>\n  <p>\n    Trong xã hội thực dân phong kiến ngột ngạt, <strong>chị Dậu</strong> hiện lên như \n    hình tượng người phụ nữ nông dân quật cường, đầy lòng thương và đức hy sinh.\n    Tác phẩm là bản cáo trạng đanh thép chống lại sự áp bức vô nhân đạo.\n  </p>\n  <ul>\n    <li>Hiện thực xã hội tàn nhẫn, chân dung người nông dân bi tráng.</li>\n    <li>Ngôn ngữ chân thực, giàu sức lay động.</li>\n    <li>Tác phẩm tiêu biểu cho dòng văn học hiện thực Việt Nam đầu thế kỷ XX.</li>\n  </ul>\n</section>\n	79000	99000	2020	tat-den.epub	\N	f	\N	9f374860-b84b-4dd4-8abd-7e54a914ee63	0	\N	NXB Văn Học	280	PUBLISHED
3e0cc37e-1f66-4f99-8db8-8abbff446a8d	2025-10-07 05:09:20.509413	2025-10-07 05:09:20.509413	\N	di-tim-le-song	Đi tìm lẽ sống (Man’s Search for Meaning)	https://307a0e78.vws.vegacdn.vn/view/v2/image/img.book/0/0/0/11703.jpg?v=4&w=350&h=510	Một tác phẩm kinh điển của Viktor E. Frankl – bác sĩ tâm thần, người sống sót sau trại tập trung Auschwitz. Cuốn sách truyền cảm hứng mạnh mẽ về sức mạnh ý chí, niềm tin và ý nghĩa cuộc sống, ngay cả trong hoàn cảnh tăm tối nhất.	<section>\n  <h2>Đi tìm lẽ sống (Man’s Search for Meaning)</h2>\n  <p>\n    <strong>Đi tìm lẽ sống</strong> là cuốn hồi ký – triết học của <em>Viktor E. Frankl</em>,\n    kể lại những trải nghiệm của ông trong trại tập trung Đức Quốc Xã và hành trình tìm ra \n    ý nghĩa của sự tồn tại. Cuốn sách cho thấy rằng, dù bị tước đoạt mọi thứ, \n    <strong>con người vẫn tự do lựa chọn thái độ sống của mình</strong>.\n  </p>\n\n  <h3>Nội dung nổi bật</h3>\n  <ul>\n    <li>Khám phá sức mạnh của tinh thần và ý chí vượt lên trên đau khổ.</li>\n    <li>Triết lý sống “Logotherapy” – chữa lành bằng cách tìm ý nghĩa cuộc đời.</li>\n    <li>Bài học về lòng biết ơn, sự kiên cường và giá trị của niềm hy vọng.</li>\n  </ul>\n\n  <blockquote>\n    “Khi ta không thể thay đổi hoàn cảnh, ta buộc phải thay đổi chính mình.”  \n    – Viktor E. Frankl\n  </blockquote>\n\n  <p>\n    Đây là cuốn sách dành cho những ai đang tìm kiếm <strong>động lực sống, mục đích và sự bình an nội tâm</strong>.\n  </p>\n</section>\n	89000	119000	2021	di-tim-le-song.epub	trending	f	\N	98fba78a-90ba-4b39-bef4-c9251908f02f	0	\N	NXB Tổng hợp TP.HCM	240	PUBLISHED
babfd670-0c6d-4c50-8cff-1b7790064a67	2025-10-08 07:37:20.088951	2025-10-08 07:37:20.088951	\N	nguoi-me-cam-sung	Người mẹ cầm súng	https://307a0e78.vws.vegacdn.vn/view/v2/image/img.fm_audio_book/0/0/0/2717.jpg?v=1&w=480&h=700	Tác phẩm của Nguyễn Thi khắc họa hình tượng người mẹ Nam Bộ kiên cường trong kháng chiến, chan chứa tình thương và ý chí sắt đá.	<section>\n  <h2>Người mẹ cầm súng</h2>\n  <p>\n    Bằng giọng văn hào sảng mà mộc mạc, <strong>Nguyễn Thi</strong> dựng lên chân dung \n    người phụ nữ vừa là mẹ, vừa là chiến sĩ. Câu chuyện thấm đẫm tình gia đình, \n    tình làng xóm và lý tưởng sống lớn lao.\n  </p>\n  <ul>\n    <li>Không khí Nam Bộ giàu nghĩa tình.</li>\n    <li>Hình tượng người mẹ – biểu tượng hy sinh và dũng cảm.</li>\n    <li>Ngôn ngữ giàu nhịp điệu, chân thực.</li>\n  </ul>\n</section>\n	79000	99000	2018	nguoi-me-cam-sung.epub	new	f	\N	f1dff6ec-3f22-4a35-bea1-993dc1004ddf	0	\N	NXB Văn Học	200	PUBLISHED
9ba584b9-d158-4b4c-9c90-f10ebfeb6095	2025-10-07 05:11:27.850771	2025-10-07 05:11:27.850771	\N	doi-ngan-dung-ngu-dai	Đời ngắn đừng ngủ dài (Life Is Short, Don’t Sleep Too Long)	https://307a0e78.vws.vegacdn.vn/view/v2/image/img.book/0/0/1/48718.jpg?v=1&w=350&h=510	Robin Sharma, tác giả nổi tiếng của “The Monk Who Sold His Ferrari”, mang đến những suy ngẫm sâu sắc và thực tế về cách sống tỉnh thức, hành động và theo đuổi ý nghĩa thật sự của cuộc đời.	<section>\n  <h2>Đời ngắn đừng ngủ dài (Life Is Short, Don’t Sleep Too Long)</h2>\n  <p>\n    <strong>Đời ngắn đừng ngủ dài</strong> là tập hợp những bài viết ngắn nhưng sâu sắc \n    của <em>Robin Sharma</em> – người truyền cảm hứng hàng đầu thế giới về lãnh đạo và phát triển bản thân.\n    Cuốn sách như một lời nhắc nhở: <strong>cuộc sống ngắn ngủi, đừng để mình sống vô thức</strong>.\n  </p>\n\n  <h3>Bạn sẽ nhận ra</h3>\n  <ul>\n    <li>Tại sao hạnh phúc không đến từ danh vọng hay tiền bạc, mà từ sự tỉnh thức và biết ơn.</li>\n    <li>Cách quản lý thời gian và năng lượng để sống trọn vẹn mỗi ngày.</li>\n    <li>Giá trị của lòng trắc ẩn, kiên trì và phát triển cá nhân.</li>\n  </ul>\n\n  <blockquote>\n    “Mỗi sáng thức dậy, hãy tự hỏi: Hôm nay mình có đang sống đúng với con người thật của mình không?”  \n    – Robin Sharma\n  </blockquote>\n\n  <p>\n    Cuốn sách là món quà cho những ai đang mệt mỏi, cần được đánh thức và tìm lại lẽ sống giữa cuộc đời bận rộn.\n  </p>\n</section>\n	89000	119000	2020	doi-ngan-dung-ngu-dai.epub	trending	f	\N	269fd6fa-9f69-4f95-8d46-55ea35a78ab7	0	\N	NXB Trẻ	256	PUBLISHED
be23f0e3-84cb-4fb3-aaa8-9bcb8693ec69	2025-10-07 05:07:48.244823	2025-10-07 05:07:48.244823	\N	dam-nghi-lon	Dám nghĩ lớn (The Magic of Thinking Big)	https://307a0e78.vws.vegacdn.vn/view/v2/image/img.book/0/0/0/16314.jpg?v=1&w=350&h=510	Cuốn sách kinh điển của David J. Schwartz, giúp bạn khai phá sức mạnh tư duy tích cực và mở rộng giới hạn bản thân. “Dám nghĩ lớn” không chỉ nói về ước mơ, mà còn là hướng dẫn thực hành để bạn biến khát vọng thành hành động và đạt được thành công bền vững trong công việc và cuộc sống.	<section>\n  <h2>Dám nghĩ lớn (The Magic of Thinking Big)</h2>\n  <p>\n    <strong>Dám nghĩ lớn</strong> của <em>David J. Schwartz</em> là một trong những cuốn sách\n    kinh điển nhất về <strong>tư duy tích cực và phát triển bản thân</strong>. \n    Thông qua các ví dụ thực tế, tác giả chỉ ra rằng thành công không đến từ xuất phát điểm,\n    mà đến từ <em>cách bạn nghĩ về bản thân và hành động vì điều đó</em>.\n  </p>\n\n  <h3>Bạn sẽ học được</h3>\n  <ul>\n    <li>Cách nuôi dưỡng niềm tin vào bản thân và khả năng thành công.</li>\n    <li>Chiến lược vượt qua nỗi sợ, hoài nghi và sự trì hoãn.</li>\n    <li>Tư duy “người lãnh đạo” giúp bạn thuyết phục và truyền cảm hứng.</li>\n    <li>Biến những mục tiêu lớn thành hành động cụ thể mỗi ngày.</li>\n  </ul>\n\n  <blockquote>\n    “Thành công bắt đầu từ niềm tin rằng bạn có thể – và bạn xứng đáng.”  \n    – David J. Schwartz\n  </blockquote>\n\n  <p>\n    Cuốn sách phù hợp với mọi ai đang tìm kiếm <strong>động lực, sự tự tin và tầm nhìn</strong> \n    để vươn lên trong sự nghiệp và cuộc sống cá nhân.\n  </p>\n</section>\n	99000	129000	2020	dam-nghi-lon.epub	trending	f	\N	c2e4bb84-05cb-4702-bfbe-0800f8713a6d	0	\N	First News – Trí Việt	380	PUBLISHED
d56d3f3a-0f7a-4301-b3ef-e046e325132a	2025-10-07 06:16:50.460805	2025-10-07 06:16:50.460805	\N	toi-tai-gioi-ban-cung-the	Tôi tài giỏi, bạn cũng thế (I’m Gifted, So Are You)	https://sachnoi.top/upload/images/toi-tai-gioi-ban-cung-the.webp	Adam Khoo chia sẻ bí quyết học tập, làm việc và quản lý cảm xúc giúp người trẻ khám phá tiềm năng của bản thân. Một trong những cuốn self-help kinh điển cho giới trẻ châu Á.	<section>\n  <h2>Tôi tài giỏi, bạn cũng thế (I’m Gifted, So Are You)</h2>\n  <p>\n    <strong>Tôi tài giỏi, bạn cũng thế</strong> là cuốn sách nổi tiếng của <em>Adam Khoo</em> – \n    doanh nhân, nhà đào tạo hàng đầu Singapore.\n    Từ chính trải nghiệm của mình, tác giả chỉ ra rằng mọi người đều có thể thành công \n    nếu biết cách khai phá tiềm năng và xây dựng tư duy tích cực.\n  </p>\n\n  <h3>Bạn sẽ học được</h3>\n  <ul>\n    <li>Phương pháp học nhanh, ghi nhớ lâu, tăng khả năng tập trung.</li>\n    <li>Kỹ năng quản lý cảm xúc và tạo động lực học tập.</li>\n    <li>Cách lập kế hoạch và rèn tính kỷ luật để đạt mục tiêu.</li>\n  </ul>\n\n  <blockquote>“Thành công không dành cho người thông minh nhất, mà cho người kiên định nhất.” – Adam Khoo</blockquote>\n</section>\n	99000	129000	2018	toi-tai-gioi-ban-cung-the.epub	popular	f	\N	4ca2dde0-989b-4856-b2c7-5d46d1949d2d	0	\N	NXB Trẻ	340	PUBLISHED
be59beba-eeeb-454f-86d4-8b6a38140573	2025-10-07 05:00:45.888631	2025-10-07 05:00:45.888631	\N	cha-giau-cha-ngheo	Cha giàu cha nghèo (Rich Dad Poor Dad)	https://cdn1.fahasa.com/media/flashmagazine/images/page_images/rich_dad_poor_dad_what_the_rich_teach_their_kids_about_money_that_the_poor_and_middle_class_do_not/2023_03_23_16_38_19_1-390x510.jpg	Bộ “kim chỉ nam” tài chính cá nhân kinh điển của Robert T. Kiyosaki, giải thích khác biệt tư duy giữa “cha nghèo” (làm công – tiêu dùng) và “cha giàu” (đầu tư – xây tài sản). Sách giúp người đọc hiểu dòng tiền, phân biệt tài sản – tiêu sản, và từng bước đạt tự do tài chính qua thói quen, kỷ luật và tư duy đầu tư dài hạn.	<section>\n  <h2>Cha giàu cha nghèo (Rich Dad Poor Dad)</h2>\n  <p>\n    <strong>Cha giàu cha nghèo</strong> là cuốn sách tài chính cá nhân nổi tiếng của\n    <em>Robert T. Kiyosaki</em>, đặt cạnh nhau hai lối tư duy: “cha nghèo” dạy học giỏi – làm công ăn lương,\n    còn “cha giàu” dạy hiểu về tiền – xây <strong>tài sản</strong> và để tiền làm việc cho mình.\n    Cuốn sách giúp người đọc thay đổi góc nhìn về <em>thu nhập, chi tiêu, đầu tư</em> và con đường\n    hướng tới <strong>tự do tài chính</strong>.\n  </p>\n\n  <h3>Bạn sẽ học được gì</h3>\n  <ul>\n    <li>Phân biệt <strong>tài sản vs. tiêu sản</strong> và ưu tiên mua tài sản sinh dòng tiền.</li>\n    <li>Hiểu <strong>luồng tiền</strong> (cashflow) và cách tối ưu chi tiêu – tiết kiệm – đầu tư.</li>\n    <li>Xây <strong>tư duy nhà đầu tư</strong>: quản trị rủi ro, đòn bẩy thông tin và học từ sai lầm.</li>\n    <li>Thiết kế lộ trình tài chính cá nhân: mục tiêu, thói quen, kỷ luật và đo lường.</li>\n  </ul>\n\n  <h3>Nội dung nổi bật</h3>\n  <ol>\n    <li>Tại sao người giàu ngày càng giàu: tư duy sở hữu tài sản.</li>\n    <li>Học cách cho tiền làm việc: dòng tiền và đầu tư đều đặn.</li>\n    <li>Vượt qua nỗi sợ tài chính: học – thử – sai – sửa.</li>\n    <li>Doanh nghiệp &amp; thuế: hiểu luật chơi để tối ưu tài chính hợp pháp.</li>\n    <li>Kế hoạch cá nhân: lập bảng dòng tiền, xây quỹ khẩn cấp, mua tài sản.</li>\n  </ol>\n\n  <blockquote>\n    “Người nghèo và trung lưu làm việc vì tiền. Người giàu bắt tiền làm việc cho họ.”\n  </blockquote>\n\n  <h3>Phù hợp với</h3>\n  <ul>\n    <li>Người mới bắt đầu quản lý tài chính cá nhân.</li>\n    <li>Sinh viên, người đi làm muốn xây thói quen đầu tư sớm.</li>\n    <li>Ai cần khung tư duy rõ ràng để tiến tới tự do tài chính.</li>\n  </ul>\n\n  <h3>Template hành động 30 ngày</h3>\n  <ol>\n    <li><strong>Tuần 1:</strong> Ghi chép chi tiêu &amp; lập bảng dòng tiền cá nhân.</li>\n    <li><strong>Tuần 2:</strong> Cắt 10–20% chi phí không cần thiết; tạo quỹ khẩn cấp.</li>\n    <li><strong>Tuần 3:</strong> Học 1 kênh tài sản (ví dụ: quỹ chỉ số, cho thuê, kinh doanh nhỏ).</li>\n    <li><strong>Tuần 4:</strong> Mua tài sản đầu tiên theo nguyên tắc nhỏ – đều – dài hạn.</li>\n  </ol>\n</section>\n	99000	129000	2019	cha-giau-cha-ngheo.epub	\N	t	\N	9e99a8ae-291b-4a2a-b9df-6adbd579aabb	0	\N	First News – Trí Việt / NXB Trẻ	336	PUBLISHED
1372c894-58ea-4c42-a5f1-fd9cb7c060ed	2025-10-07 05:22:08.286144	2025-10-07 05:22:08.286144	\N	khuyen-hoc	Khuyến học (Education and the Making of Character)	https://cdn1.fahasa.com/media/flashmagazine/images/page_images/khuyen_hoc/2024_06_10_11_08_00_1-390x510.jpg	Tác phẩm kinh điển của Fukuzawa Yukichi – nhà tư tưởng khai sáng Nhật Bản, nhấn mạnh vai trò của tri thức, tự lực và giáo dục trong việc kiến tạo một quốc gia văn minh, thịnh vượng.	<section>\n  <h2>Khuyến học (Education and the Making of Character)</h2>\n  <p>\n    <strong>Khuyến học</strong> là lời kêu gọi vĩ đại về tinh thần tự học và khai sáng con người,\n    được viết trong thời kỳ chuyển mình của nước Nhật. \n    Tác phẩm khẳng định rằng tri thức là nền tảng để một dân tộc phát triển và cá nhân có thể tự lập, tự cường.\n  </p>\n\n  <h3>Tư tưởng chính</h3>\n  <ul>\n    <li>Tri thức không dành riêng cho tầng lớp nào – ai cũng có thể học để tiến bộ.</li>\n    <li>Tự học là cội nguồn của tự do và phẩm giá.</li>\n    <li>Giáo dục phải gắn với đạo đức và hành động thực tế.</li>\n  </ul>\n\n  <blockquote>“Không có gì quý hơn việc khai sáng trí tuệ con người.” – Fukuzawa Yukichi</blockquote>\n</section>\n	69000	89000	2019	khuyen-hoc.epub	best_seller	f	\N	3efb93c8-9351-469a-8827-2a1d6478ed64	0	\N	NXB Trẻ	200	PUBLISHED
7228aeda-482b-4fa7-81c2-1ef0c82b7879	2025-10-07 23:33:05.061357	2025-10-07 23:33:05.061357	\N	chien-tranh-va-hoa-binh	Chiến Tranh Và Hòa Bình (War and Peace)	https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1518599327i/38542943.jpg	Thiên tiểu thuyết sử thi của Lev Tolstoy về nước Nga thời Napoléon, đan cài chiến trận, lịch sử và số phận con người; một đỉnh cao văn học thế giới.	<section>\n  <h2>Chiến Tranh Và Hòa Bình (War and Peace)</h2>\n  <p>\n    Tác phẩm theo chân các gia đình quý tộc Nga giữa biến cố chiến tranh: tình yêu, danh dự, niềm tin\n    và ý nghĩa đời người. Tolstoy kiến tạo thế giới nhân vật đồ sộ, ngôn ngữ huy hoàng và suy tư triết học sâu sắc.\n  </p>\n  <h3>Giá trị nổi bật</h3>\n  <ul>\n    <li>Bức tranh lịch sử – xã hội Nga đầu thế kỷ XIX.</li>\n    <li>Nhân vật đa chiều: Pierre, Andrei, Natasha…</li>\n    <li>Sự hòa quyện giữa sử thi và triết học đời sống.</li>\n  </ul>\n</section>\n	79000	99000	2020	suc-manh-cua-thoi-quen.epub	\N	f	\N	23aca654-b594-4fc3-8b16-3a5c67fe5da7	0	\N	NXB Văn Học	1400	PUBLISHED
3fb0582f-d511-4fbf-b375-f1108ceb648c	2025-10-07 23:28:15.475354	2025-10-07 23:28:15.475354	\N	cay-cam-ngot-cua-toi	Cây cam ngọt của tôi (My Sweet Orange Tree)	https://thuvienninhthuan.vn/Upload/2023/05/24/Cay%20cam%20ngot.jpg_2023Thg524_025003143(1).jpg	Tuyệt phẩm thiếu nhi Brazil của José Mauro de Vasconcelos về cậu bé Zezé tinh nghịch, nhạy cảm và tình bạn lạ kỳ với “cây cam ngọt”. Nuôi dưỡng lòng trắc ẩn và nghị lực lớn lên.	<section>\n  <h2>Cây cam ngọt của tôi (My Sweet Orange Tree)</h2>\n  <p>\n    Từ những nghèo khó và đòn roi, <strong>Zezé</strong> học cách yêu thương, thứ tha\n    và tìm niềm an ủi bên cây cam – người bạn biết lắng nghe. Tác phẩm chân thực mà dịu dàng,\n    khiến người đọc vừa rưng rưng vừa mỉm cười.\n  </p>\n  <h3>Giá trị</h3>\n  <ul>\n    <li>Bức chân dung tuổi thơ đa cảm, can trường.</li>\n    <li>Ngôn ngữ mộc mạc, giàu xúc cảm.</li>\n    <li>Bài học chữa lành, thấu hiểu và trưởng thành.</li>\n  </ul>\n</section>\n	79000	99000	2019	suc-manh-cua-thoi-quen.epub	\N	f	\N	82da5265-8819-4e03-8d9a-943005fd7824	0	\N	NXB Kim Đồng	320	PUBLISHED
893cc426-9df0-4fef-a6c7-4a98c642623e	2025-10-07 23:31:22.707925	2025-10-07 23:31:22.707925	\N	chien-binh-cau-vong	Chiến binh cầu vồng	https://bizweb.dktcdn.net/thumb/1024x1024/100/363/455/products/chienbinhcauvong.jpg	Câu chuyện có thật đầy cảm hứng về nhóm học trò nghèo ở đảo Belitung (Indonesia) dưới sự dẫn dắt của cô giáo Ikal, cho thấy giáo dục có thể đổi đời.	<section>\n  <h2>Chiến binh cầu vồng (Laskar Pelangi)</h2>\n  <p>\n    Mười đứa trẻ – mười sắc màu hy vọng. Dù thiếu thốn đủ bề, các em gìn giữ niềm vui học tập,\n    cùng thầy cô vượt khó để mở cánh cửa tương lai. Tác phẩm chạm tới trái tim bằng những khoảnh khắc\n    hồn nhiên mà kiên cường.\n  </p>\n  <h3>Thông điệp</h3>\n  <ul>\n    <li>Giáo dục là cơ hội bình đẳng cho mọi đứa trẻ.</li>\n    <li>Tình thầy trò, bạn bè là sức mạnh lớn nhất.</li>\n    <li>Niềm tin và nỗ lực có thể đổi thay số phận.</li>\n  </ul>\n</section>\n	79000	99000	2018	suc-manh-cua-thoi-quen.epub	\N	f	\N	0307a4d4-0480-4e91-85aa-dc7a3edcea5d	0	\N	NXB Trẻ	420	PUBLISHED
64a6aceb-6a27-4e79-a826-d2d18cb5219d	2025-10-07 05:30:17.20776	2025-10-07 05:30:17.20776	\N	nha-gia-kim	Nhà giả kim (The Alchemist)	https://cdn1.fahasa.com/media/flashmagazine/images/page_images/nha_gia_kim_tai_ban_2020/2024_03_20_18_29_19_1-390x510.jpg	Tác phẩm huyền thoại của Paulo Coelho kể về hành trình cậu bé chăn cừu Santiago đi tìm kho báu, nhưng thật ra là hành trình tìm lại chính mình. “Nhà giả kim” là câu chuyện về niềm tin, định mệnh và ước mơ.	<section>\n  <h2>Nhà giả kim (The Alchemist)</h2>\n  <p>\n    <strong>Nhà giả kim</strong> là tiểu thuyết nổi tiếng của <em>Paulo Coelho</em>, \n    mang đậm màu sắc triết lý và huyền ảo. \n    Câu chuyện kể về cậu bé Santiago rời quê hương đi tìm kho báu, \n    và trên đường đi, cậu khám phá ra kho báu thật sự nằm trong chính tâm hồn mình.\n  </p>\n\n  <h3>Thông điệp chính</h3>\n  <ul>\n    <li>Hãy theo đuổi ước mơ và lắng nghe trái tim mình.</li>\n    <li>Mọi thử thách đều là bài học để ta trưởng thành.</li>\n    <li>Kho báu thật sự là hành trình, không phải đích đến.</li>\n  </ul>\n\n  <blockquote>“Khi bạn thật sự mong muốn điều gì, cả vũ trụ sẽ hợp lực giúp bạn đạt được điều đó.” – Paulo Coelho</blockquote>\n\n  <p>\n    “Nhà giả kim” là một biểu tượng của văn học hiện đại, truyền cảm hứng cho hàng triệu người \n    về sức mạnh của niềm tin và hành trình khám phá bản thân.\n  </p>\n</section>\n	99000	129000	2017	nha-gia-kim.epub	popular	f	\N	8d06af92-4ef7-4766-a7b8-2b1a1665535a	0	\N	NXB Văn Học	228	PUBLISHED
764e8d5d-8d00-4d27-aa42-bac1c3c4f38d	2025-10-07 05:20:15.621562	2025-10-07 05:20:15.621562	\N	hoc-khon-ngoan-la-khong-gian-nan	Học khôn ngoan là không gian nan (Learn Smarter, Not Harder)	https://cdn1.fahasa.com/media/catalog/product/i/m/image_176868.jpg	Cuốn sách mang đến các phương pháp học tập hiện đại, dựa trên khoa học nhận thức, giúp người đọc học nhanh – nhớ lâu – áp dụng hiệu quả. “Học khôn ngoan là không gian nan” không nói về học nhiều hơn, mà là học đúng cách, có hệ thống, và có chiến lược.	<section>\n  <h2>Học khôn ngoan là không gian nan (Learn Smarter, Not Harder)</h2>\n  <p>\n    <strong>Học khôn ngoan là không gian nan</strong> giúp bạn hiểu rõ cơ chế của trí nhớ và cách não bộ học hiệu quả nhất.\n    Cuốn sách hướng dẫn cách biến việc học thành một kỹ năng chiến lược – thông minh, nhẹ nhàng nhưng hiệu quả vượt trội.\n  </p>\n\n  <h3>Bạn sẽ học được</h3>\n  <ul>\n    <li>Áp dụng nguyên tắc <strong>Active Recall</strong> và <strong>Spaced Repetition</strong>.</li>\n    <li>Xây dựng thói quen tập trung, tránh xao nhãng khi học.</li>\n    <li>Cách ghi chú sáng tạo, lập kế hoạch và tự đánh giá tiến bộ.</li>\n  </ul>\n\n  <blockquote>“Học giỏi không phải là học nhiều – mà là học đúng.”</blockquote>\n  <p>Cuốn sách phù hợp cho học sinh, sinh viên, và người đi làm muốn học nhanh hơn, hiểu sâu hơn và nhớ lâu hơn.</p>\n</section>\n	89000	119000	2022	hoc-khon-ngoan-la-khong-gian-nan.epub	best_seller	f	\N	f0f4929c-2522-4d24-b510-313eabed6e33	0	\N	NXB Trẻ	280	PUBLISHED
a7c8018f-4889-4792-9daf-773554cb7153	2025-10-07 23:25:59.231042	2025-10-07 23:25:59.231042	\N	canh-buom-do-tham	Cánh buồm đỏ thắm (Scarlet Sails)	https://waka.vn/static/ebook/0/0/1/38486_1_drm2/OEBPS/images/canhbuomdotham.jpg	Bản tình ca cổ tích hiện đại của Aleksandr Grin về niềm tin, ước mơ và tình yêu thuần khiết – nơi “cánh buồm đỏ thắm” là biểu tượng của hy vọng.	<section>\n  <h2>Cánh buồm đỏ thắm (Scarlet Sails)</h2>\n  <p>\n    Câu chuyện về <strong>Assol</strong> và <strong>Arthur Grey</strong> thắp sáng niềm tin rằng\n    những điều kỳ diệu thuộc về người kiên trì với mơ ước. Giọng văn lãng mạn, giàu hình tượng,\n    đưa độc giả tới một không gian cổ tích dịu dàng.\n  </p>\n  <h3>Thông điệp</h3>\n  <ul>\n    <li>Tin vào ước mơ và nỗ lực sẽ gặp điều diệu kỳ.</li>\n    <li>Tình yêu như ánh đèn dẫn lối hy vọng.</li>\n    <li>Chất thơ lãng mạn Nga đầu thế kỷ XX.</li>\n  </ul>\n</section>\n	79000	99000	2020	suc-manh-cua-thoi-quen.epub	\N	f	\N	1055fcb1-fc27-420d-bd5c-781d8de1c45c	0	\N	NXB Văn Học	240	PUBLISHED
e7d92a61-7e51-40c5-8347-537e4c59b40d	2025-10-07 23:24:29.69285	2025-10-07 23:24:29.69285	\N	anne-toc-do-duoi-chai-nha-xanh	Anne tóc đỏ dưới chái nhà xanh (Anne of Green Gables)	https://bizweb.dktcdn.net/thumb/1024x1024/100/363/455/products/anne-toc-do-duoi-chai-nha-xanh-dbb1a1fd-9ed9-4431-9266-d64995d9ba15.jpg?v=1733393474277	Câu chuyện cổ điển về cô bé mồ côi Anne Shirley giàu trí tưởng tượng được gia đình Cuthbert nhận nuôi ở Green Gables. Hài hước, ấm áp và giàu cảm hứng trưởng thành.	<section>\n  <h2>Anne tóc đỏ dưới chái nhà xanh (Anne of Green Gables)</h2>\n  <p>\n    <strong>Anne Shirley</strong> – cô bé tóc đỏ bướng bỉnh, mơ mộng – đã biến mái nhà Green Gables\n    thành một thế giới rực rỡ sắc màu. Từ những rắc rối "cộp mác Anne" đến tình bạn,\n    tình thân và khát vọng học tập, câu chuyện chạm tới trái tim bao thế hệ.\n  </p>\n  <h3>Điểm đặc sắc</h3>\n  <ul>\n    <li>Văn phong tươi sáng, giàu chất thơ và óc khôi hài.</li>\n    <li>Thông điệp về gia đình, tình bạn và sự tự tin là chính mình.</li>\n    <li>Bối cảnh đảo Prince Edward đầy hoài niệm.</li>\n  </ul>\n  <blockquote>“Cuộc đời thật tuyệt vì còn có những ngày mai mới.”</blockquote>\n</section>\n	79000	99000	2021	suc-manh-cua-thoi-quen.epub	\N	f	\N	95f8dbf7-91bf-463f-8c5f-83b7db7ab76a	0	\N	NXB Trẻ	384	PUBLISHED
ee924371-afe9-44b6-a9d0-e3e20bdd6030	2025-10-07 06:20:42.740099	2025-10-07 06:20:42.740099	\N	toi-tu-hoc	Tôi tự học	https://sachmoi.net/wp-content/uploads/2025/06/ebook-toi-tu-hoc-pdf.jpg	Một tác phẩm kinh điển của triết gia Nguyễn Duy Cần, ca ngợi tinh thần tự học – tự rèn – tự làm chủ tri thức, khơi dậy khát vọng khai sáng bản thân cho mỗi con người.	<section>\n  <h2>Tôi tự học</h2>\n  <p>\n    <strong>Tôi tự học</strong> là tác phẩm triết lý sâu sắc của <em>Nguyễn Duy Cần</em>, \n    khẳng định rằng học không chỉ để có kiến thức, mà là để hoàn thiện nhân cách.\n    Cuốn sách truyền cảm hứng về tinh thần tự lập trí tuệ, học để làm người hữu ích.\n  </p>\n\n  <h3>Tư tưởng chính</h3>\n  <ul>\n    <li>Tự học là nền tảng của tự do và tiến bộ.</li>\n    <li>Giáo dục chân chính bắt đầu từ nội lực và sự tự ý thức.</li>\n    <li>Trí tuệ không thể vay mượn – chỉ có thể rèn luyện.</li>\n  </ul>\n\n  <blockquote>“Người biết học là người biết sống.” – Nguyễn Duy Cần</blockquote>\n</section>\n	79000	99000	2016	toi-tu-hoc.epub	popular	f	\N	c44770ab-60ef-4c62-af39-e1a8dae9f0b0	0	\N	NXB Trẻ	256	PUBLISHED
0562bd95-7f63-49d3-9a00-1b30c621f64e	2025-10-07 23:29:52.603268	2025-10-07 23:29:52.603268	\N	charlottes-web	Charlotte’s Web	https://online.fliphtml5.com/jozwk/fsgh/files/large/c74d97b01eae257e44aa9d5bade97baf.webp	Kiệt tác thiếu nhi của E. B. White kể tình bạn cảm động giữa lợn con Wilbur và nhện Charlotte. Một câu chuyện dịu dàng về lòng tốt, sự hy sinh và phép màu từ những điều nhỏ bé.	<section>\n  <h2>Charlotte’s Web</h2>\n  <p>\n    Khi <strong>Wilbur</strong> đối mặt nguy cơ bị làm thịt, nhện <strong>Charlotte</strong>\n    đã dệt nên những thông điệp kỳ diệu để cứu bạn. Tác phẩm ca ngợi tình bạn chân thành và\n    vẻ đẹp của vòng tuần hoàn sự sống nơi nông trại.\n  </p>\n  <h3>Điểm đáng nhớ</h3>\n  <ul>\n    <li>Văn phong tinh tế, ấm áp; minh hoạ dịu dàng.</li>\n    <li>Nhân vật giàu tính biểu tượng, dễ mến.</li>\n    <li>Thông điệp nhân ái, biết ơn và trân trọng sự sống.</li>\n  </ul>\n</section>\n	79000	99000	2020	suc-manh-cua-thoi-quen.epub	\N	f	\N	98de6fe2-456c-48fc-ad25-f39f50276a7c	0	\N	NXB Trẻ	256	PUBLISHED
794c4db8-8572-489c-87c6-6d22b9f746eb	2025-10-07 05:27:38.92941	2025-10-07 05:27:38.92941	\N	minh-la-ca-viec-cua-minh-la-boi	Mình là cá việc của mình là bơi (I’m a Fish, So I Must Swim)	https://cdn1.fahasa.com/media/catalog/product/m/_/m_nh_l_c_b_a.jpg	Cuốn sách truyền cảm hứng của Takeshi Furukawa dành cho những ai đang lạc hướng. Bằng giọng văn nhẹ nhàng, tác giả khuyên bạn hãy sống là chính mình, bơi theo dòng chảy riêng và tin vào hành trình của bản thân.	<section>\n  <h2>Mình là cá việc của mình là bơi (I’m a Fish, So I Must Swim)</h2>\n  <p>\n    <strong>Mình là cá việc của mình là bơi</strong> là cuốn sách nhỏ nhưng sâu sắc, \n    mang đến thông điệp về <strong>lòng kiên định và tự tin</strong> trong hành trình sống.\n    Tác giả khích lệ mỗi người dám khác biệt, dám làm điều mình tin tưởng – dù bị hoài nghi.\n  </p>\n\n  <h3>Thông điệp chính</h3>\n  <ul>\n    <li>Không cần chạy theo chuẩn mực của người khác – hãy là chính mình.</li>\n    <li>Mọi hành trình đều có giá trị nếu bạn không ngừng bơi về phía trước.</li>\n    <li>Tự tin, chân thành và bền bỉ – đó là cách sống hạnh phúc.</li>\n  </ul>\n\n  <blockquote>“Là cá, việc của tôi là bơi. Không cần so sánh với chim, vì chim bay, cá bơi.”</blockquote>\n</section>\n	69000	89000	2020	minh-la-ca-viec-cua-minh-la-boi.epub	popular	f	\N	18069a28-2f6a-401b-a214-68dcbfa3fc1f	0	\N	NXB Kim Đồng	180	PUBLISHED
3860693b-cd98-473e-8f27-43f2eff6de66	2025-10-07 04:58:53.352708	2025-10-07 04:58:53.352708	\N	ca-phe-cung-tony	Cà phê cùng Tony (Coffee with Tony)	https://307a0e78.vws.vegacdn.vn/view/v2/image/img.fm_audio_book/0/0/0/170.jpg?v=2&w=480&h=700	Một tập hợp những câu chuyện đời thường, hài hước và sâu sắc được kể bằng giọng văn duyên dáng của Tony Buổi Sáng. “Cà phê cùng Tony” là cuốn sách truyền cảm hứng về tinh thần học hỏi, khát vọng vươn lên, và thái độ sống tích cực cho giới trẻ Việt Nam trên hành trình trưởng thành.	<section>\n  <h2>Cà phê cùng Tony (Coffee with Tony)</h2>\n  <p>\n    <strong>Cà phê cùng Tony</strong> là tập hợp những bài viết nổi tiếng của \n    <em>Tony Buổi Sáng</em> – một hiện tượng mạng xã hội từng gây bão với lối viết dí dỏm, \n    sâu cay và đầy cảm hứng. Cuốn sách đưa người đọc đi qua những câu chuyện nhỏ nhưng \n    mang ý nghĩa lớn về học tập, công việc, ước mơ và cách làm người.\n  </p>\n\n  <h3>Điểm đặc sắc</h3>\n  <ul>\n    <li>Những mẩu chuyện đời thường, gần gũi, được kể bằng giọng văn hóm hỉnh và chân thật.</li>\n    <li>Thông điệp tích cực về <strong>học hỏi, dấn thân và khát vọng vươn lên</strong>.</li>\n    <li>Khơi dậy tinh thần <em>“ra biển lớn”</em> – rời khỏi vùng an toàn để trưởng thành hơn.</li>\n  </ul>\n\n  <h3>Nội dung nổi bật</h3>\n  <ol>\n    <li><strong>Chuyện học hành:</strong> Bài học về sự kiên trì, thái độ với tri thức và việc học suốt đời.</li>\n    <li><strong>Chuyện đi làm:</strong> Từ thái độ chuyên nghiệp, cách ứng xử nơi công sở đến trách nhiệm với công việc.</li>\n    <li><strong>Chuyện ra đời:</strong> Những câu chuyện truyền cảm hứng về khởi nghiệp, thất bại và nghị lực sống.</li>\n  </ol>\n\n  <blockquote>\n    “Nếu bạn sinh ra ở nông thôn, đừng tự ti. Nếu bạn sinh ra ở thành thị, đừng tự mãn. \n    Quan trọng là sau 5 năm nữa, bạn đã đi xa tới đâu.”\n  </blockquote>\n\n  <h3>Vì sao nên đọc cuốn sách này?</h3>\n  <p>\n    Không chỉ đơn thuần là những bài viết ngắn, “Cà phê cùng Tony” giống như \n    <strong>cuộc trò chuyện buổi sáng với một người bạn tri kỷ</strong>. \n    Mỗi câu chuyện đều để lại một bài học nhẹ nhàng, giúp bạn nhận ra rằng thành công \n    không đến từ may mắn mà từ sự chuẩn bị và rèn luyện không ngừng.\n  </p>\n\n  <h3>Phù hợp với</h3>\n  <ul>\n    <li>Sinh viên và người trẻ đang trên hành trình khởi nghiệp, phát triển bản thân.</li>\n    <li>Người cần nguồn cảm hứng, năng lượng tích cực cho công việc và cuộc sống.</li>\n    <li>Những ai yêu văn phong gần gũi, hài hước nhưng đầy chiều sâu.</li>\n  </ul>\n</section>\n	79000	99000	2017	ca-phe-cung-tony.epub	\N	t	\N	457280f2-ff8b-48d5-8b08-4c09ee26b9dd	0	\N	NXB Trẻ	308	PUBLISHED
ea98325b-dc75-4810-a7f2-858c65cae8bc	2025-10-07 04:54:05.340412	2025-10-07 04:54:05.340412	\N	bi-quyet-hoc-nhanh-nho-lau	Bí quyết học nhanh nhớ lâu (Learn Faster, Remember Longer)	https://307a0e78.vws.vegacdn.vn/view/v2/image/img.book/0/0/0/29190.jpg?v=1&w=350&h=510	Cuốn sách thực hành giúp bạn tăng tốc độ học và tối ưu khả năng ghi nhớ bằng các kỹ thuật đã được kiểm chứng như truy hồi chủ động, lặp lại ngắt quãng, liên tưởng đa giác quan và “interleaving”. Nội dung ngắn gọn, nhiều ví dụ, kèm checklist áp dụng ngay cho việc học và làm việc hàng ngày.	<section>\n  <h2>Bí quyết học nhanh nhớ lâu</h2>\n  <p>\n    Cuốn sách tập trung vào các phương pháp học dựa trên bằng chứng, giúp bạn\n    <strong>tăng tốc độ tiếp thu</strong> và <strong>duy trì trí nhớ dài hạn</strong>.\n    Thay vì học “nhồi”, bạn sẽ thực hành những kỹ thuật hiệu quả như\n    <em>truy hồi chủ động</em>, <em>lặp lại ngắt quãng</em>, <em>ghi chú đa kênh</em>\n    và <em>xen kẽ chủ đề (interleaving)</em>.\n  </p>\n\n  <h3>Bạn sẽ học được gì</h3>\n  <ul>\n    <li>Xây dựng lộ trình học 4 bước: Mục tiêu → Chia nhỏ → Luyện truy hồi → Phản hồi.</li>\n    <li>Áp dụng <strong>Spaced Repetition</strong> để chuyển thông tin vào trí nhớ dài hạn.</li>\n    <li>Tạo <strong>Active Recall</strong> qua flashcards, câu hỏi tự kiểm tra và mini-quiz.</li>\n    <li>Thiết kế <strong>ghi chú đa giác quan</strong> (text + sketch + mindmap) để tăng độ bám.</li>\n    <li>Dùng <strong>Pomodoro sâu</strong> (Deep Pomodoro) và “Focus Sprint” 50–80 phút.</li>\n    <li>Chống quên với lịch ôn tập 1–3–7–14 ngày và sổ tay lỗi nhớ (Memory Log).</li>\n  </ul>\n\n  <h3>Dành cho ai</h3>\n  <p>\n    Học sinh, sinh viên, người đi làm cần học nhanh – nhớ lâu, ôn thi chứng chỉ, hoặc\n    phải cập nhật kiến thức liên tục trong công việc.\n  </p>\n\n  <h3>Mục lục rút gọn</h3>\n  <ol>\n    <li>Tư duy học hiệu quả: từ “đọc – chép” sang “làm – kiểm”.</li>\n    <li>Active Recall &amp; Spaced Repetition: cặp đôi vàng của trí nhớ.</li>\n    <li>Interleaving &amp; biến thể bài tập: luyện độ dẻo nhận thức.</li>\n    <li>Thiết kế buổi học sâu: mục tiêu, thời lượng, phản hồi.</li>\n    <li>Ghi chú đa kênh: Cornell, Sketch Note, Mind Map.</li>\n    <li>Quy trình 2 tuần: lịch ôn 1–3–7–14 ngày.</li>\n    <li>Bộ công cụ: flashcards, checklist, template kế hoạch.</li>\n  </ol>\n\n  <h3>Điểm nổi bật</h3>\n  <ul>\n    <li><strong>Thực hành ngay:</strong> bài tập nhỏ cuối mỗi mục, có đáp án mẫu.</li>\n    <li><strong>Template sẵn dùng:</strong> kế hoạch học 14 ngày &amp; checklist ôn tập.</li>\n    <li><strong>Khoa học – cô đọng:</strong> bám sát các nguyên lý nhận thức hiện đại.</li>\n  </ul>\n\n  <blockquote>\n    “Bạn không ghi nhớ bằng thời gian ngồi học – bạn ghi nhớ bằng số lần bạn tự truy hồi thông tin.”\n  </blockquote>\n\n  <h3>Hướng dẫn khởi động nhanh</h3>\n  <ol>\n    <li>Chọn 1 chủ đề nhỏ (30–60 phút).</li>\n    <li>Đọc nhanh &amp; ghi chú ngắn (không chép nguyên văn).</li>\n    <li>Tự đặt 5–10 câu hỏi &amp; trả lời không nhìn tài liệu.</li>\n    <li>Lên lịch ôn: 1–3–7–14 ngày; mỗi lần 10–15 phút.</li>\n  </ol>\n</section>\n	99000	129000	2025	bi-quyet-hoc-nhanh-nho-lau.epub	\N	t	\N	731499ec-b4b2-4253-8392-60460eb50e5f	0	\N	KITE Books	220	PUBLISHED
c15021d9-7d26-48ba-9494-56ca63dca74f	2025-10-07 22:07:39.428141	2025-10-07 22:07:39.428141	\N	lich-su-viet-nam-bang-tranh-tap-2	Lịch Sử Việt Nam Bằng Tranh – Tập 2: Chống Quân Xâm Lược Phương Bắc	https://salt.tikicdn.com/cache/w1200/media/catalog/product/c/h/chong-xam-luoc.jpg	Tập 2 tái hiện các cuộc kháng chiến chống xâm lược phương Bắc buổi đầu dựng nước, nhấn mạnh tinh thần độc lập và lòng dũng cảm của dân tộc.	<section>\n  <h2>Lịch Sử Việt Nam Bằng Tranh – Tập 2: Chống Quân Xâm Lược Phương Bắc</h2>\n  <p>\n    Trình bày các sự kiện kháng chiến tiêu biểu thời Bắc thuộc sớm:\n    Hai Bà Trưng, Bà Triệu, cùng những cuộc nổi dậy giữ nước của người Việt.\n  </p>\n  <h3>Nội dung chính</h3>\n  <ul>\n    <li>Bối cảnh lịch sử – hành chính và văn hóa thời kỳ.</li>\n    <li>Nhân vật – trận đánh – mốc thời gian quan trọng.</li>\n    <li>Bản đồ – sơ đồ diễn biến qua tranh minh họa.</li>\n  </ul>\n</section>\n	79000	99000	2020	lich-su-viet-nam-2.epub	\N	f	\N	c893a27f-4cd0-482f-9935-c16a641c50af	0	\N	NXB Kim Đồng	160	PUBLISHED
2fcbbf24-37a9-4ccd-9551-291683cd6e50	2025-10-07 22:05:43.074406	2025-10-07 22:05:43.074406	\N	lich-su-viet-nam-bang-tranh-tap-1	Lịch Sử Việt Nam Bằng Tranh – Tập 1: Thời Hùng Vương	https://www.nxbtre.com.vn/Images/Book/NXBTreStoryFull_27112015_041123.jpg	Tập mở đầu bộ “Lịch sử Việt Nam bằng tranh”, tái hiện thời Hùng Vương dựng nước Văn Lang qua nét vẽ sinh động, kiến thức rõ ràng – phù hợp thiếu nhi và bạn đọc phổ thông.	<section>\n  <h2>Lịch Sử Việt Nam Bằng Tranh – Tập 1: Thời Hùng Vương</h2>\n  <p>\n    Giới thiệu thời kỳ lập quốc Văn Lang: truyền thuyết Lạc Long Quân – Âu Cơ,\n    các đời Hùng Vương, đời sống cư dân nông nghiệp lúa nước, phong tục tập quán.\n  </p>\n  <h3>Đặc điểm</h3>\n  <ul>\n    <li>Minh họa sắc nét, chú giải ngắn gọn.</li>\n    <li>Dẫn giải mốc sự kiện và địa danh quan trọng.</li>\n    <li>Góc “em có biết?” mở rộng kiến thức.</li>\n  </ul>\n</section>\n	79000	99000	2020	lich-su-viet-nam-1.epub	\N	f	\N	c893a27f-4cd0-482f-9935-c16a641c50af	0	\N	NXB Kim Đồng	160	PUBLISHED
05cae035-bc8e-4992-83e4-b72481433221	2025-10-07 22:19:53.27999	2025-10-07 22:19:53.27999	\N	lich-su-viet-nam-bang-tranh-tap-5	Lịch Sử Việt Nam Bằng Tranh – Tập 5 (Thời Trần & kháng chiến Nguyên – Mông)	https://nhasachmienphi.com/images/thumbnail/nhasachmienphi-lich-su-viet-nam-bang-tranh-tap-5-nha-tran-thang-giac-nguyen-mong.jpg	Tái hiện vương triều Trần: cải cách, văn hoá và ba lần kháng chiến chống Nguyên – Mông, khắc họa hào khí Đông A với Trần Hưng Đạo, Trần Quốc Toản…	<section>\n  <h2>Lịch Sử Việt Nam Bằng Tranh – Tập 5</h2>\n  <p>\n    Trình bày thời Trần: tổ chức nhà nước, đời sống xã hội, văn hoá – Phật giáo \n    và ba lần kháng chiến Nguyên – Mông. Hệ thống mốc thời gian, nhân vật \n    và trận đánh được minh họa trực quan.\n  </p>\n  <h3>Nội dung tiêu biểu</h3>\n  <ul>\n    <li>Hào khí Đông A và chiến lược thủy chiến Bạch Đằng (1288).</li>\n    <li>Nhân vật lớn: Trần Thái Tông, Trần Nhân Tông, Trần Hưng Đạo.</li>\n    <li>Đời sống văn hoá, giáo dục, tôn giáo thời Trần.</li>\n  </ul>\n</section>\n	79000	99000	2020	lich-su-viet-nam-tap-5.epub	\N	f	\N	c893a27f-4cd0-482f-9935-c16a641c50af	0	\N	NXB Kim Đồng	176	PUBLISHED
79a6ec6b-8add-440b-9b33-7505b90a9443	2025-10-07 22:19:53.27999	2025-10-07 22:19:53.27999	\N	lich-su-viet-nam-bang-tranh-tap-8	Lịch Sử Việt Nam Bằng Tranh – Tập 8 (Tây Sơn – đầu triều Nguyễn)	https://nhasachmienphi.com/images/thumbnail/nhasachmienphi-lich-su-viet-nam-bang-tranh-tap-8-thoi-le-so.jpg	Thuật lại khởi nghĩa Tây Sơn, thống nhất đất nước, bang giao và các cuộc chiến với Xiêm – Thanh; tiếp nối là giai đoạn đầu triều Nguyễn.	<section>\n  <h2>Lịch Sử Việt Nam Bằng Tranh – Tập 8</h2>\n  <p>\n    Từ phong trào Tây Sơn, Quang Trung – Nguyễn Huệ, đến bước chuyển sang \n    triều Nguyễn đầu triều. Tác phẩm nhấn mạnh các sự kiện quân sự, cải cách \n    và hoạt động bang giao quan trọng.\n  </p>\n  <h3>Điểm nổi bật</h3>\n  <ul>\n    <li>Chiến thắng Ngọc Hồi – Đống Đa, vai trò của Quang Trung.</li>\n    <li>Khung thời gian chuyển tiếp sang nhà Nguyễn.</li>\n    <li>Minh hoạ – sơ đồ chiến trận rõ ràng, dễ theo dõi.</li>\n  </ul>\n</section>\n	79000	99000	2022	lich-su-viet-nam-bang-tranh-tap-8.epub	\N	f	\N	c893a27f-4cd0-482f-9935-c16a641c50af	0	\N	NXB Kim Đồng	184	PUBLISHED
e7fb1201-530c-4813-95ce-349587205765	2025-10-07 22:19:53.27999	2025-10-07 22:19:53.27999	\N	lich-su-viet-nam-bang-tranh-tap-7	Lịch Sử Việt Nam Bằng Tranh – Tập 7 Khởi nghĩa Lam Sơn	https://nhasachmienphi.com/images/thumbnail/nhasachmienphi-lich-su-viet-nam-bang-tranh-tap-7-khoi-nghia-lam-son.jpg	Khắc họa thời Lê sơ cực thịnh, giai đoạn Lê trung hưng và cục diện Trịnh–Nguyễn phân tranh ở Đàng Ngoài – Đàng Trong.	<section>\n  <h2>Lịch Sử Việt Nam Bằng Tranh – Tập 7</h2>\n  <p>\n    Từ thiết chế nhà nước thời Lê Thánh Tông, pháp luật Hồng Đức, đến \n    cục diện Đàng Ngoài – Đàng Trong. Sách cung cấp khung nhìn hệ thống \n    về chính trị, kinh tế, văn hoá giai đoạn dài nhiều biến động.\n  </p>\n  <h3>Nội dung chính</h3>\n  <ul>\n    <li>Pháp điển Hồng Đức và cải cách giáo dục, khoa cử.</li>\n    <li>Quan hệ Trịnh – Nguyễn, chiến tuyến và kinh tế vùng.</li>\n    <li>Đồ hoạ bản đồ, niên biểu, hộp kiến thức mở rộng.</li>\n  </ul>\n</section>\n	79000	99000	2022	lich-su-viet-nam-bang-tranh-tap-7.epub	\N	f	\N	c893a27f-4cd0-482f-9935-c16a641c50af	0	\N	NXB Kim Đồng	184	PUBLISHED
ce737755-6c67-41b9-9495-5177bddafc4c	2025-10-07 05:26:04.464787	2025-10-07 05:26:04.464787	\N	luat-hap-dan	Luật hấp dẫn (The Law of Attraction)	https://307a0e78.vws.vegacdn.vn/view/v2/image/img.book/0/0/1/39059.jpg?v=1&w=350&h=510	Cuốn sách khám phá sức mạnh của tư duy và niềm tin – rằng những gì bạn tập trung vào sẽ trở thành hiện thực. “Luật hấp dẫn” giúp người đọc học cách kiểm soát cảm xúc, hướng năng lượng tích cực để thu hút thành công và hạnh phúc.	<section>\n  <h2>Luật hấp dẫn (The Law of Attraction)</h2>\n  <p>\n    <strong>Luật hấp dẫn</strong> là cẩm nang giúp bạn hiểu rằng mỗi suy nghĩ và cảm xúc đều là năng lượng \n    có khả năng thu hút điều tương ứng trong cuộc sống. \n    Khi bạn nghĩ tích cực, hành động đúng hướng, bạn sẽ tạo ra thực tại mình mong muốn.\n  </p>\n\n  <h3>Nội dung nổi bật</h3>\n  <ul>\n    <li>Hiểu nguyên lý của Luật hấp dẫn và cách vận dụng vào cuộc sống.</li>\n    <li>Thực hành cảm xúc tích cực, lòng biết ơn và hình dung mục tiêu.</li>\n    <li>Tạo thói quen tư duy thành công và loại bỏ năng lượng tiêu cực.</li>\n  </ul>\n\n  <blockquote>“Bạn trở thành điều bạn nghĩ đến suốt ngày.” – Napoleon Hill</blockquote>\n</section>\n	85000	109000	2018	luat-hap-dan.epub	best_seller	f	\N	2869d07c-07df-4b12-bcdb-b12428ac0d16	0	\N	NXB Lao Động	320	PUBLISHED
4ad4cb0b-1ce4-400f-bbfb-f5fe07bcf203	2025-10-07 06:22:26.025182	2025-10-07 06:22:26.025182	\N	tu-duy-nhanh-va-cham	Tư duy nhanh và chậm (Thinking, Fast and Slow)	https://cdn1.fahasa.com/media/catalog/product/u/n/untitled-2_1_17.jpg	Tác phẩm kinh điển của Daniel Kahneman – nhà tâm lý học đoạt giải Nobel Kinh tế. Sách giải thích hai hệ thống tư duy trong não người: tư duy nhanh – trực giác, và tư duy chậm – logic, giúp chúng ta hiểu rõ cách ra quyết định và tránh sai lầm nhận thức.	<section>\n  <h2>Tư duy nhanh và chậm (Thinking, Fast and Slow)</h2>\n  <p>\n    <strong>Tư duy nhanh và chậm</strong> là công trình tâm lý học kinh điển của <em>Daniel Kahneman</em>, \n    phân tích cách bộ não con người hoạt động và ra quyết định. \n    Cuốn sách giúp độc giả hiểu rõ hơn về giới hạn của trực giác và sức mạnh của lý trí.\n  </p>\n\n  <h3>Bạn sẽ học được</h3>\n  <ul>\n    <li>Hai hệ thống tư duy: tự động và có ý thức.</li>\n    <li>Nguyên nhân của các sai lầm trong phán đoán và ra quyết định.</li>\n    <li>Cách nhận diện và vượt qua các thiên kiến nhận thức.</li>\n  </ul>\n\n  <blockquote>“Không gì đánh lừa chúng ta giỏi bằng chính bộ não của mình.” – Daniel Kahneman</blockquote>\n</section>\n	159000	199000	2019	tu-duy-nhanh-va-cham.epub	popular	f	\N	fdbd9330-ae5f-456b-a7d2-517b9983375d	0	\N	NXB Thế Giới	640	PUBLISHED
ed1d70b9-9338-4d79-a349-7b837b993769	2025-10-07 22:02:58.546967	2025-10-07 22:02:58.546967	\N	hoang-tu-be	Hoàng tử bé (The Little Prince)	https://cdn1.fahasa.com/media/flashmagazine/images/page_images/hoang_tu_be___le_petit_prince___phien_ban_moi/2023_06_27_15_59_02_1-390x510.jpg	Câu chuyện cổ tích hiện đại của Antoine de Saint-Exupéry về cậu Hoàng tử từ hành tinh B-612, chất chứa triết lý thẳm sâu về tình yêu, tình bạn và trách nhiệm.	<section>\n  <h2>Hoàng tử bé (The Little Prince)</h2>\n  <p>\n    <strong>Hoàng tử bé</strong> là chuyến chu du giữa các hành tinh để đi tìm ý nghĩa của tình yêu\n    và sự gắn bó. Tác phẩm đan xen chất thơ, minh triết và những ẩn dụ dịu dàng dành cho cả thiếu nhi lẫn người lớn.\n  </p>\n  <h3>Thông điệp</h3>\n  <ul>\n    <li>“Người lớn” và cái nhìn đã đánh mất sự hồn nhiên.</li>\n    <li>Trách nhiệm với điều mình đã “thuần hóa”.</li>\n    <li>Giá trị của tình bạn, tình yêu và sự thấu hiểu.</li>\n  </ul>\n  <blockquote>“Điều quan trọng chỉ có thể nhìn thấy bằng trái tim.”</blockquote>\n</section>\n	79000	99000	2017	hoang-tu-be.epub	\N	f	\N	7d4575d8-417b-4a6b-bc57-bc95451a48f9	0	\N	NXB Trẻ	160	PUBLISHED
8e75ea50-9da3-4c2c-a455-d570ea7415ca	2025-10-07 06:20:42.740099	2025-10-07 06:20:42.740099	\N	tren-duong-bang	Trên đường băng	https://307a0e78.vws.vegacdn.vn/view/v2/image/img.fm_audio_book/0/0/0/212.jpg?v=3&w=360&h=526	Một tập hợp các bài viết truyền cảm hứng của Tony Buổi Sáng, khơi dậy tinh thần học hỏi, dấn thân và khát vọng thành công cho người trẻ Việt Nam trước khi “cất cánh”.	<section>\n  <h2>Trên đường băng</h2>\n  <p>\n    <strong>Trên đường băng</strong> là tuyển tập các bài viết nổi tiếng của <em>Tony Buổi Sáng</em>, \n    nói về quá trình chuẩn bị hành trang để bước vào đời. \n    Những câu chuyện dí dỏm, gần gũi nhưng chứa đựng nhiều bài học sâu sắc về thái độ sống, \n    tinh thần tự lập và khát vọng vươn lên.\n  </p>\n\n  <h3>Điểm nổi bật</h3>\n  <ul>\n    <li>Khuyến khích người trẻ ra khỏi vùng an toàn để “ra biển lớn”.</li>\n    <li>Truyền cảm hứng học tập, làm việc chuyên nghiệp và sống có lý tưởng.</li>\n    <li>Giọng văn hóm hỉnh, gần gũi, đậm chất Việt.</li>\n  </ul>\n\n  <blockquote>“Muốn bay được cao, bạn phải sẵn sàng chạy đà thật xa.” – Tony Buổi Sáng</blockquote>\n</section>\n	79000	99000	2017	tren-duong-bang.epub	popular	f	\N	457280f2-ff8b-48d5-8b08-4c09ee26b9dd	0	\N	NXB Trẻ	308	PUBLISHED
ef5abdbc-ed50-4912-88f5-7bb549dd6194	2025-10-07 05:24:36.79187	2025-10-07 05:24:36.79187	\N	loi-song-toi-gian-cua-nguoi-nhat	Lối sống tối giản của người Nhật (Goodbye, Things)	https://307a0e78.vws.vegacdn.vn/view/v2/image/img.fm_audio_book/0/0/0/386.jpg?v=1&w=360&h=526	Tác phẩm nổi tiếng của Fumio Sasaki – người đi đầu trong phong trào sống tối giản Nhật Bản, chia sẻ hành trình từ một người sống bừa bộn đến cuộc sống nhẹ nhõm và hạnh phúc hơn nhờ “ít đi để được nhiều hơn”.	<section>\n  <h2>Lối sống tối giản của người Nhật (Goodbye, Things)</h2>\n  <p>\n    <strong>Lối sống tối giản của người Nhật</strong> kể về hành trình của <em>Fumio Sasaki</em> khi buông bỏ vật chất \n    để tìm lại sự tự do tinh thần. Cuốn sách truyền tải thông điệp: \n    <strong>chúng ta không cần nhiều để hạnh phúc – chỉ cần đúng thứ thực sự quan trọng</strong>.\n  </p>\n\n  <h3>Bạn sẽ nhận ra</h3>\n  <ul>\n    <li>Cách dọn dẹp không gian sống để “dọn dẹp” cả tâm trí.</li>\n    <li>Vì sao vật chất càng nhiều, con người càng ít tự do.</li>\n    <li>Giá trị của sự giản đơn, hiện diện và biết đủ.</li>\n  </ul>\n\n  <blockquote>“Tối giản không phải là bỏ đi mọi thứ, mà là giữ lại điều quan trọng nhất.” – Fumio Sasaki</blockquote>\n</section>\n	89000	119000	2021	loi-song-toi-gian-cua-nguoi-nhat.epub	best_seller	f	\N	5889e04e-9c68-4a6c-b488-1a3dc5806a14	0	\N	NXB Thế Giới	256	PUBLISHED
95e1f346-923b-4956-96fa-af7ce2717eda	2025-10-07 06:57:37.25938	2025-10-07 06:57:37.25938	\N	suc-manh-cua-thoi-quen	Sức mạnh của thói quen (The Power of Habit)	https://cdn1.fahasa.com/media/flashmagazine/images/page_images/suc_manh_cua_thoi_quen___the_power_of_habit/2023_03_14_16_18_58_1-390x510.jpg	Bestseller của Charles Duhigg giải mã cơ chế hình thành thói quen qua mô hình Cue – Routine – Reward (Tín hiệu – Thực thi – Phần thưởng). Sách chỉ ra vì sao thói quen chi phối kết quả học tập, công việc, sức khỏe và cách thiết kế – thay đổi – duy trì thói quen bằng các “điểm tựa” (keystone habits) để nâng hiệu suất sống và làm việc.	<section>\n  <h2>Sức mạnh của thói quen (The Power of Habit)</h2>\n  <p>\n    <strong>Sức mạnh của thói quen</strong> trình bày khoa học đằng sau hành vi lặp lại hằng ngày,\n    cho thấy vì sao thói quen định hình <em>bạn là ai</em> và <em>bạn đạt được gì</em>.\n    Charles Duhigg tổng hợp nghiên cứu thần kinh – hành vi để đưa ra khung thực hành giúp\n    xây dựng thói quen tốt và thay thế thói quen xấu.\n  </p>\n\n  <h3>Khung cốt lõi: Habit Loop</h3>\n  <ul>\n    <li><strong>Cue (Tín hiệu):</strong> tác nhân kích hoạt hành vi (thời điểm, địa điểm, trạng thái cảm xúc).</li>\n    <li><strong>Routine (Thực thi):</strong> hành vi tự động diễn ra sau tín hiệu.</li>\n    <li><strong>Reward (Phần thưởng):</strong> cảm giác/giá trị nhận được củng cố vòng lặp.</li>\n  </ul>\n\n  <h3>Chiến lược thay đổi thói quen</h3>\n  <ol>\n    <li>Xác định <em>Routine</em> hiện tại và phần thưởng bạn thật sự khao khát.</li>\n    <li>Tách <em>Cue</em> (thời gian, vị trí, cảm xúc, người liên quan, hành động trước đó).</li>\n    <li>Giữ nguyên <em>Cue</em> và <em>Reward</em>, thay thế bằng <strong>Routine mới</strong> lành mạnh.</li>\n    <li>Dùng <strong>keystone habits</strong> (thói quen mấu chốt) để kéo theo thay đổi hàng loạt.</li>\n  </ol>\n\n  <h3>Ứng dụng</h3>\n  <ul>\n    <li><strong>Cá nhân:</strong> xây lịch tập luyện, ăn uống, tập trung làm việc theo block thời gian.</li>\n    <li><strong>Đội nhóm:</strong> chuẩn hóa nghi thức họp, phản hồi, và luồng công việc.</li>\n    <li><strong>Tổ chức:</strong> thiết kế văn hóa dựa trên thói quen tích cực và hệ thống thưởng phạt.</li>\n  </ul>\n\n  <blockquote>\n    “Thói quen không biến mất, chúng chỉ được thay thế. Hãy chủ động thiết kế vòng lặp của mình.”\n  </blockquote>\n\n  <h3>Kế hoạch 21 ngày (gợi ý)</h3>\n  <ul>\n    <li><strong>Tuần 1:</strong> ghi log tín hiệu – hành vi – phần thưởng (3 lần/ngày).</li>\n    <li><strong>Tuần 2:</strong> thử 2–3 routine thay thế cho cùng một cue/reward, chọn cái hiệu quả nhất.</li>\n    <li><strong>Tuần 3:</strong> gắn “điểm tựa” (habit anchor) vào thói quen sẵn có và thiết lập nhắc việc.</li>\n  </ul>\n</section>\n	149000	189000	2018	suc-manh-cua-thoi-quen.epub	popular	f	\N	823d503b-e3aa-4a25-bcc5-150b5e11cc16	0	\N	Alphabooks / NXB Lao Động	408	PUBLISHED
c50cc72f-95c6-406c-bf84-5486a6e0e110	2025-10-07 22:19:53.27999	2025-10-07 22:19:53.27999	\N	lich-su-viet-nam-bang-tranh-tap-6	Lịch Sử Việt Nam Bằng Tranh – Tập 6 (Nhà Hồ – Khởi nghĩa Lam Sơn)	https://nhasachmienphi.com/images/thumbnail/nhasachmienphi-lich-su-viet-nam-bang-tranh-tap-6-thoi-nha-ho.jpg	Điểm lại cải cách thời Hồ, cuộc xâm lược của nhà Minh và khởi nghĩa Lam Sơn do Lê Lợi lãnh đạo – đặt nền cho triều Lê sơ.	<section>\n  <h2>Lịch Sử Việt Nam Bằng Tranh – Tập 6</h2>\n  <p>\n    Giới thiệu bối cảnh lịch sử cuối Trần – đầu Hồ, cải cách hành chính – tiền tệ, \n    rồi khởi nghĩa Lam Sơn đi đến thắng lợi. Hệ thống bản đồ – timeline giúp ghi nhớ nhanh.\n  </p>\n  <h3>Điểm nhấn</h3>\n  <ul>\n    <li>Lê Lợi, Nguyễn Trãi và tư tưởng “Bình Ngô đại cáo”.</li>\n    <li>Diễn biến các trận đánh then chốt, sách lược quân sự – ngoại giao.</li>\n    <li>Hình ảnh minh hoạ rõ ràng, chú giải ngắn gọn.</li>\n  </ul>\n</section>\n	79000	99000	2021	lich-su-viet-nam-bang-tranh-tap-6.epub	\N	f	\N	c893a27f-4cd0-482f-9935-c16a641c50af	0	\N	NXB Kim Đồng	168	PUBLISHED
3ddf8331-c103-44ac-bf41-37a1d92395f8	2025-10-07 06:15:23.425299	2025-10-07 06:15:23.425299	\N	song-va-khat-vong	Sống và khát vọng	https://cdn1.fahasa.com/media/catalog/product/0/_/0_7_6.jpg	Tác phẩm của Nguyễn Trọng Nghĩa – một cuốn sách truyền cảm hứng về tinh thần dấn thân, khát vọng cống hiến và bản lĩnh sống tích cực cho thế hệ trẻ Việt Nam.	<section>\n  <h2>Sống và khát vọng</h2>\n  <p>\n    <strong>Sống và khát vọng</strong> là tập hợp những câu chuyện, bài học và chia sẻ\n    từ những con người Việt Nam dám mơ ước và hành động.\n    Cuốn sách nhấn mạnh giá trị của khát vọng sống, tinh thần phụng sự và sự kiên định trước nghịch cảnh.\n  </p>\n\n  <h3>Giá trị nội dung</h3>\n  <ul>\n    <li>Khơi dậy tinh thần tự lập và lòng tự hào dân tộc.</li>\n    <li>Câu chuyện về những người trẻ vươn lên từ khó khăn.</li>\n    <li>Thông điệp sống tích cực, yêu thương và sẻ chia.</li>\n  </ul>\n\n  <blockquote>“Khát vọng là ngọn lửa thắp sáng hành trình của tuổi trẻ.”</blockquote>\n</section>\n	79000	99000	2023	song-va-khat-vong.epub	popular	f	\N	88297e9a-6ea2-4fad-a9f8-97682569f5af	0	\N	NXB Chính Trị Quốc Gia	210	PUBLISHED
5337a637-b9a4-4e4b-81d6-60b6f197acd7	2025-10-07 05:14:45.213049	2025-10-07 05:14:45.213049	\N	dung-bao-gio-di-an-mot-minh	Đừng bao giờ đi ăn một mình (Never Eat Alone)	https://cdn1.fahasa.com/media/flashmagazine/images/page_images/dung_bao_gio_di_an_mot_minh_tai_ban_2022/2023_03_21_16_38_31_1-390x510.jpg	Keith Ferrazzi – chuyên gia kết nối hàng đầu thế giới – chia sẻ những nguyên tắc xây dựng mối quan hệ bền vững và mạng lưới xã hội giúp bạn thành công trong công việc, kinh doanh và cuộc sống.	<section>\n  <h2>Đừng bao giờ đi ăn một mình (Never Eat Alone)</h2>\n  <p>\n    <strong>Đừng bao giờ đi ăn một mình</strong> là cuốn cẩm nang thực tế về <strong>nghệ thuật kết nối con người</strong>,\n    được viết bởi <em>Keith Ferrazzi</em> – cố vấn chiến lược và diễn giả quốc tế. \n    Tác giả chứng minh rằng thành công không chỉ đến từ năng lực cá nhân, \n    mà còn từ <em>mối quan hệ bạn xây dựng và duy trì mỗi ngày</em>.\n  </p>\n\n  <h3>Bạn sẽ học được</h3>\n  <ul>\n    <li>Nghệ thuật kết nối tự nhiên, chân thành – không vụ lợi.</li>\n    <li>Cách mở rộng mạng lưới xã hội hiệu quả trong công việc và đời sống.</li>\n    <li>Chiến lược giao tiếp để tạo ảnh hưởng và niềm tin.</li>\n    <li>Tư duy “cho đi trước khi nhận” giúp bạn được yêu quý và tôn trọng.</li>\n  </ul>\n\n  <blockquote>\n    “Thành công không phải là leo lên đỉnh núi một mình, mà là giúp người khác cùng leo lên.”  \n    – Keith Ferrazzi\n  </blockquote>\n\n  <p>\n    Cuốn sách dành cho những ai muốn trở thành người có tầm ảnh hưởng, \n    xây dựng quan hệ bền chặt và phát triển sự nghiệp một cách thông minh.\n  </p>\n</section>\n	109000	149000	2018	dung-bao-gio-di-an-mot-minh.epub	trending	f	\N	41647682-e70c-493f-8a0a-5cf38fc96876	0	\N	Alphabooks / NXB Lao Động	420	PUBLISHED
f767478d-171a-4edf-b1b8-949dcb1069f6	2025-10-07 22:22:56.844293	2025-10-07 22:22:56.844293	\N	alice-o-xu-so-dieu-ky	Alice ở xứ sở diệu kỳ (Alice’s Adventures in Wonderland)	https://cdn1.fahasa.com/media/catalog/product/c/o/cover_alice_bia_1.jpg	Kiệt tác thiếu nhi – kỳ ảo của Lewis Carroll về cô bé Alice rơi xuống hang thỏ và bước vào một thế giới nghịch lý, hài hước và đầy ẩn dụ triết học. Tác phẩm vừa nuôi dưỡng trí tưởng tượng, vừa khơi gợi tư duy phản biện về “quy tắc” người lớn.	<section>\n  <h2>Alice ở xứ sở diệu kỳ (Alice’s Adventures in Wonderland)</h2>\n  <p>\n    <strong>Alice ở xứ sở diệu kỳ</strong> là câu chuyện kinh điển mở ra một thế giới \n    phi lý nhưng logic theo cách riêng, nơi thời gian, kích thước và ngôn ngữ \n    đều có thể “bẻ cong”. Qua cuộc phiêu lưu của Alice, người đọc khám phá \n    quyền năng của trí tưởng tượng và tinh thần đặt câu hỏi.\n  </p>\n  <h3>Điểm đặc sắc</h3>\n  <ul>\n    <li>Nhân vật biểu tượng: Thỏ Trắng, Mèo Cheshire, Nữ hoàng Cơ.</li>\n    <li>Ngôn ngữ dí dỏm, giàu ẩn dụ triết học và chơi chữ.</li>\n    <li>Tác phẩm dành cho cả thiếu nhi lẫn người lớn yêu văn chương.</li>\n  </ul>\n  <blockquote>“Chúng ta đi càng nhanh, càng cần phải tiếp tục chạy để ở yên một chỗ.”</blockquote>\n</section>\n	79000	99000	2021	alice-o-xsdk.epub	\N	f	\N	331f017c-dd49-4fb5-9460-db45aed570f7	0	\N	NXB Kim Đồng	200	PUBLISHED
4c8430de-26dc-467c-96e1-bdde6f935960	2025-10-07 22:21:29.829963	2025-10-07 22:21:29.829963	\N	trang-quynh	Trạng Quỳnh	https://cdn1.fahasa.com/media/flashmagazine/images/page_images/truyen_trang_quynh/2020_04_10_16_27_39_1-390x510.JPG	Tuyển truyện dân gian Việt Nam về nhân vật Trạng Quỳnh – thông minh, hóm hỉnh, ưa đối đáp. Câu chuyện dí dỏm, “chơi chữ” tinh quái phê phán thói hư tật xấu và ca ngợi trí tuệ dân gian.	<section>\n  <h2>Trạng Quỳnh</h2>\n  <p>\n    <strong>Trạng Quỳnh</strong> là hệ thống truyện cười – giai thoại dân gian \n    xoay quanh nhân vật nổi tiếng thông minh, ứng đối lanh lợi. \n    Các câu chuyện giải trí mà sâu cay, phản ánh xã hội xưa bằng tiếng cười dân dã.\n  </p>\n  <h3>Giá trị</h3>\n  <ul>\n    <li>Ngôn ngữ hóm hỉnh, giàu “chơi chữ”, dễ đọc.</li>\n    <li>Phê phán thói hư, đề cao trí khôn và đạo lý dân gian.</li>\n    <li>Phù hợp thiếu nhi và bạn đọc yêu văn học dân gian.</li>\n  </ul>\n</section>\n	79000	99000	2020	trang-quynh.epub	\N	f	\N	f591cb36-59b6-4a04-adc6-8bf68174337b	0	\N	NXB Kim Đồng	224	PUBLISHED
d41bb898-6771-434c-bf49-c7c7c81853e7	2025-10-07 06:24:40.964101	2025-10-07 06:24:40.964101	\N	tuoi-tre-dang-bao-nhieu	Tuổi trẻ đáng bao nhiêu	https://307a0e78.vws.vegacdn.vn/view/v2/image/img.fm_audio_book/0/0/0/341.jpg?v=3&w=360&h=526	Một cuốn sách dành cho những người trẻ đang hoang mang giữa ngã rẽ cuộc đời, giúp bạn tìm lại nhiệt huyết, tự tin và khát vọng sống đúng với chính mình.	<section>\n  <h2>Tuổi trẻ đáng bao nhiêu</h2>\n  <p>\n    <strong>Tuổi trẻ đáng bao nhiêu</strong> là cuốn sách của <em>Rosie Nguyễn</em> viết cho \n    thế hệ trẻ Việt Nam – những người đang đi tìm định hướng, đam mê và giá trị bản thân.\n    Tác phẩm kết hợp giữa trải nghiệm cá nhân và những lời khuyên chân thành về học tập, làm việc và sống ý nghĩa.\n  </p>\n\n  <h3>Điểm đặc sắc</h3>\n  <ul>\n    <li>Chạm đến cảm xúc của người trẻ bằng ngôn ngữ gần gũi, thực tế.</li>\n    <li>Câu chuyện truyền cảm hứng về dám mơ và dám làm.</li>\n    <li>Thông điệp “Tuổi trẻ không để lãng phí – mà để trưởng thành.”</li>\n  </ul>\n\n  <blockquote>“Tuổi trẻ chỉ đến một lần – hãy sống sao cho không hối tiếc.” – Rosie Nguyễn</blockquote>\n</section>\n	79000	99000	2016	tuoi-tre-dang-gia-bao-nhieu.epub	popular	f	\N	7db39eb4-a1ab-41b7-9cf8-0a03c01df019	0	\N	NXB Hội Nhà Văn	320	PUBLISHED
d4399c37-08f6-4558-afcf-1cd1dd1fc217	2025-10-07 06:14:01.124243	2025-10-07 06:14:01.124243	\N	ren-luyen-tu-duy-phan-bien	Rèn luyện tư duy phản biện (Critical Thinking)	https://cdn1.fahasa.com/media/catalog/product/r/_/r_n_luy_n_t_duy_ph_n_bi_n_i_gi_-_139k.jpg	Cuốn sách cung cấp các phương pháp rèn luyện tư duy phản biện — kỹ năng then chốt của thời đại thông tin. Người đọc sẽ học cách phân tích, đặt câu hỏi, đánh giá lập luận và đưa ra quyết định logic, khách quan.	<section>\n  <h2>Rèn luyện tư duy phản biện (Critical Thinking)</h2>\n  <p>\n    <strong>Rèn luyện tư duy phản biện</strong> giúp bạn phát triển khả năng suy nghĩ độc lập, \n    nhận diện ngụy biện, phân tích thông tin và đánh giá vấn đề một cách logic.\n    Cuốn sách hướng dẫn từng bước cụ thể để nâng cao năng lực phản biện trong học tập, làm việc và cuộc sống.\n  </p>\n\n  <h3>Bạn sẽ học được</h3>\n  <ul>\n    <li>Cách đặt câu hỏi đúng để khai mở vấn đề.</li>\n    <li>Phân biệt giữa cảm xúc và lý trí trong ra quyết định.</li>\n    <li>Nhận diện thông tin sai lệch, định kiến và thành kiến nhận thức.</li>\n    <li>Áp dụng tư duy phản biện vào giao tiếp, học tập và lãnh đạo.</li>\n  </ul>\n\n  <blockquote>“Tư duy phản biện không phải để phản đối — mà để hiểu sâu hơn.”</blockquote>\n</section>\n	99000	129000	2021	ren-luyen-tu-duy-phan-bien.epub	popular	f	\N	cd48556c-371a-4cd9-8753-7ef352719f42	0	\N	NXB Dân Trí	300	PUBLISHED
5dc1d124-c30c-4958-bf6f-c09d701c5b4b	2025-10-07 05:03:23.571764	2025-10-07 05:03:23.571764	\N	dac-nhan-tam	Đắc nhân tâm (How to Win Friends and Influence People)	https://307a0e78.vws.vegacdn.vn/view/v2/image/img.book/0/0/0/10990.jpg?v=2&w=350&h=510	Tác phẩm kinh điển của Dale Carnegie về nghệ thuật giao tiếp, ứng xử và thuyết phục — giúp hàng triệu người trên thế giới nâng cao khả năng xây dựng mối quan hệ, tạo thiện cảm, và ảnh hưởng tích cực đến người khác. “Đắc nhân tâm” không chỉ là cuốn sách dạy kỹ năng, mà còn là triết lý sống nhân văn, hướng con người đến sự đồng cảm và tôn trọng trong giao tiếp.	<section>\n  <h2>Đắc nhân tâm (How to Win Friends and Influence People)</h2>\n  <p>\n    <strong>Đắc nhân tâm</strong> là một trong những cuốn sách có ảnh hưởng nhất mọi thời đại về nghệ thuật giao tiếp\n    và lãnh đạo. Được viết bởi <em>Dale Carnegie</em> từ năm 1936, cuốn sách đã giúp hàng trăm triệu người trên thế giới\n    thay đổi cách họ nhìn nhận, ứng xử và thuyết phục người khác trong cuộc sống và công việc.\n  </p>\n\n  <h3>Nội dung cốt lõi</h3>\n  <p>\n    Thông qua những nguyên tắc giản dị mà sâu sắc, Dale Carnegie chỉ ra rằng thành công đến từ\n    <strong>cách chúng ta đối xử với người khác</strong>. Cuốn sách không dạy thao túng hay giả tạo,\n    mà khơi dậy sự chân thành, tôn trọng và khả năng đặt mình vào vị trí người khác.\n  </p>\n\n  <h3>Bạn sẽ học được gì</h3>\n  <ul>\n    <li>Cách khiến người khác yêu quý bạn một cách tự nhiên.</li>\n    <li>Bí quyết để người khác lắng nghe và hợp tác mà không cần ép buộc.</li>\n    <li>Phương pháp xử lý mâu thuẫn và phê bình mà vẫn giữ được thiện cảm.</li>\n    <li>Nghệ thuật lãnh đạo bằng sự đồng cảm và tôn trọng con người.</li>\n  </ul>\n\n  <h3>Bốn phần chính của cuốn sách</h3>\n  <ol>\n    <li><strong>Nghệ thuật ứng xử cơ bản:</strong> 3 nguyên tắc vàng giúp mọi mối quan hệ trở nên tích cực.</li>\n    <li><strong>6 cách tạo thiện cảm:</strong> Bí quyết khiến người khác yêu mến bạn ngay từ lần gặp đầu tiên.</li>\n    <li><strong>12 cách hướng người khác theo suy nghĩ của bạn:</strong> Thuyết phục bằng sự hiểu biết và đồng cảm.</li>\n    <li><strong>9 nguyên tắc lãnh đạo:</strong> Truyền cảm hứng và khơi dậy tiềm năng trong người khác.</li>\n  </ol>\n\n  <blockquote>\n    “Bạn có thể đạt được mọi điều bạn muốn trong cuộc sống, nếu bạn giúp người khác đạt được điều họ muốn.”  \n    – Dale Carnegie\n  </blockquote>\n\n  <h3>Giá trị vượt thời gian</h3>\n  <p>\n    Sau gần một thế kỷ, “Đắc nhân tâm” vẫn là kim chỉ nam cho mọi lứa tuổi – từ sinh viên, nhân viên, lãnh đạo\n    đến doanh nhân. Cuốn sách không chỉ dạy giao tiếp, mà còn giúp bạn <strong>hiểu người khác để sống tốt hơn</strong>,\n    <strong>truyền cảm hứng</strong> và <strong>xây dựng lòng tin</strong> trong mọi mối quan hệ.\n  </p>\n\n  <h3>Phù hợp với</h3>\n  <ul>\n    <li>Người muốn cải thiện kỹ năng giao tiếp và ứng xử xã hội.</li>\n    <li>Nhà lãnh đạo, doanh nhân, quản lý đội nhóm.</li>\n    <li>Người trẻ đang tìm kiếm sự tự tin và khả năng thuyết phục.</li>\n  </ul>\n</section>\n	119000	159000	2020	dac-nhan-tam.epub	\N	t	\N	1b1580e9-658d-4bbf-b82c-caac139c1e15	0	\N	First News – Trí Việt / NXB Tổng hợp TP.HCM	320	PUBLISHED
61c1e2d0-a6f1-4b83-9c9d-aac7a4a3414f	2025-10-07 23:19:23.252509	2025-10-07 23:19:23.252509	\N	nhung-cuoc-phieu-luu-tom-sawyer	Những cuộc phiêu lưu – Tom Sawyer	https://dinhtibooks.com.vn/images/products/2023/10/30/large/bia_nhung-cuoc-phieu-luu-cua-tom-sawyer_tb7-2023_1698650674.webp	Kiệt tác thiếu nhi – phiêu lưu của Mark Twain về cậu bé Tom Sawyer tinh nghịch bên dòng sông Mississippi. Câu chuyện giàu chất hài hước, kịch tính và ấm áp tình bạn, khắc họa tuổi thơ tự do, gan dạ và khát vọng khám phá thế giới.	<section>\n  <h2>Những cuộc phiêu lưu – Tom Sawyer (The Adventures of Tom Sawyer)</h2>\n  <p>\n    <strong>Tom Sawyer</strong> sống cùng dì Polly ở thị trấn nhỏ St. Petersburg bên sông Mississippi. \n    Với trí tưởng tượng phong phú và tính cách bốc đồng, Tom cùng người bạn thân <em>Huckleberry Finn</em> \n    liên tục rơi vào những cuộc phiêu lưu: trốn ra đảo, khám phá hang động, \n    vô tình chứng kiến vụ án trong nghĩa địa và dũng cảm vạch mặt kẻ thủ ác.\n  </p>\n  <h3>Điểm đặc sắc</h3>\n  <ul>\n    <li>Giọng văn hóm hỉnh, tinh tế; chân dung tuổi thơ sống động và chân thực.</li>\n    <li>Bối cảnh miền Nam nước Mỹ cuối thế kỷ 19 với phong tục, ngôn ngữ địa phương giàu bản sắc.</li>\n    <li>Thông điệp về tình bạn, lòng can đảm và khát vọng tự do.</li>\n  </ul>\n  <blockquote>\n    “Tuổi thơ không chỉ để nhớ – mà để sống hết mình và học cách trở thành người tử tế.”\n  </blockquote>\n</section>\n	79000	99000	2021	suc-manh-cua-thoi-quen.epub	\N	f	\N	ef7dc74e-f029-446a-9540-8e9841083379	0	\N	NXB Kim Đồng	320	PUBLISHED
dae7274f-8c8f-476b-b762-f814c3753cda	2025-10-08 07:33:49.548503	2025-10-08 07:33:49.548503	\N	dat-rung-phuong-nam	Đất rừng phương Nam	https://i.imgur.com/ZrvdQbl.jpg	Tiểu thuyết phiêu lưu – thiếu nhi kinh điển của Đoàn Giỏi về cậu bé An giữa miền Tây sông nước; giàu phong vị Nam Bộ, chan chứa tình người và tình đất.	<section>\n  <h2>Đất rừng phương Nam</h2>\n  <p>\n    Theo chân An và bạn bè giữa rừng U Minh, Cà Mau, tác phẩm mở ra thế giới \n    mênh mang sông rạch, rừng tràm, chợ nổi… Câu chuyện vừa dữ dội vừa dịu lành, \n    tôn vinh phẩm chất nghĩa tình, kiên cường của con người Nam Bộ.\n  </p>\n  <ul>\n    <li>Không khí sông nước – rừng phương Nam sống động.</li>\n    <li>Nhân vật phóng khoáng, giàu nghĩa khí.</li>\n    <li>Ngôn ngữ giàu hình ảnh, giàu chất phương ngữ.</li>\n  </ul>\n</section>\n	79000	99000	2021	dat-rung-phuong-nam.epub	new	f	\N	dccf4c33-bbea-474e-aa2e-cbb73273f16e	0	\N	NXB Kim Đồng	340	PUBLISHED
e551d3cd-e7f8-438a-ba47-40cb56f77690	2025-10-07 23:50:24.20603	2025-10-07 23:50:24.20603	\N	chuyen-phieu-luu-ky-dieu	Chuyến phiêu lưu kỳ diệu của Edward Tulane	https://bizweb.dktcdn.net/thumb/1024x1024/100/363/455/products/chuyen-phieu-luu-dieu-ky-cua-edward-new-01.jpg	Hành trình biến đổi của chú thỏ sứ Edward từ kiêu kỳ đến biết yêu thương, qua những lần lưu lạc và gặp gỡ. Một câu chuyện chữa lành về mất mát, hy vọng và trái tim biết mở ra.	<section>\n  <h2>Chuyến phiêu lưu kỳ diệu của Edward Tulane</h2>\n  <p>\n    Edward – chú thỏ sứ “hoàn hảo” – bị ném khỏi con tàu và trôi dạt qua tay nhiều người.\n    Mỗi cuộc gặp là một bài học về <strong>tình yêu</strong> và <strong>lòng trắc ẩn</strong>,\n    để rồi Edward hiểu rằng trái tim chỉ thực sự sống khi biết yêu thương.\n  </p>\n  <ul>\n    <li>Văn phong tinh tế, hình ảnh giàu biểu tượng.</li>\n    <li>Chạm tới chủ đề mất mát và chữa lành.</li>\n    <li>Minh họa đẹp, phù hợp đọc chung cùng trẻ nhỏ.</li>\n  </ul>\n</section>\n	79000	99000	2019	suc-manh-cua-thoi-quen.epub	\N	f	\N	f0d1a7a6-2b73-49d6-b492-0a7e7f447225	0	\N	NXB Trẻ	224	PUBLISHED
1e72acbc-e660-4599-a22a-af0b127de9c8	2025-10-07 23:53:07.173545	2025-10-07 23:53:07.173545	\N	khu-vuon-bi-mat	Khu vườn bí mật	https://www.nxbtre.com.vn/Images/Book/nxbtre_full_27122019_051255.jpg	Câu chuyện cổ điển của Frances Hodgson Burnett về cô bé Mary Lennox, khu vườn bị khóa kín và hành trình chữa lành – trưởng thành giữa thiên nhiên và tình bạn.	<section>\n  <h2>Khu vườn bí mật (The Secret Garden)</h2>\n  <p>\n    Từ cô bé cáu kỉnh, cô độc, <strong>Mary</strong> dần mở lòng khi phát hiện khu vườn bị lãng quên\n    và kết bạn với Dickon, Colin. Thiên nhiên và yêu thương giúp các em hồi sinh cả tâm hồn lẫn thể chất.\n  </p>\n  <ul>\n    <li>Không khí Anh quốc cổ điển, tinh tế.</li>\n    <li>Biểu tượng chữa lành qua khu vườn hồi sinh.</li>\n    <li>Phù hợp để đọc cùng gia đình.</li>\n  </ul>\n</section>\n	79000	99000	2019	suc-manh-cua-thoi-quen.epub	\N	f	\N	84385144-f2ea-411a-9608-612db1b202cb	0	\N	NXB Kim Đồng	320	PUBLISHED
f377eeef-f0b2-407e-8e09-6d9c44ac9b0a	2025-10-07 23:51:36.843596	2025-10-07 23:51:36.843596	\N	khong-gia-dinh	Không gia đình	https://ebookvie.com/wp-content/uploads/2024/01/Khong-gia-dinh-Hector-Malot.jpg	Kiệt tác thiếu nhi Pháp của Hector Malot kể về cậu bé Rémi mồ côi, phiêu bạt cùng gánh hát của cụ Vitalis. Câu chuyện xúc động về nghị lực, lòng nhân ái và khát vọng tìm về gia đình.	<section>\n  <h2>Không gia đình</h2>\n  <p>\n    Từ những cung đường rét mướt đến thành phố phồn hoa, <strong>Rémi</strong> lớn lên qua lao động\n    và tình bạn. Tác phẩm đề cao <strong>lòng tử tế</strong>, <strong>sự kiên cường</strong> và\n    niềm tin vào điều thiện.\n  </p>\n  <ul>\n    <li>Cốt truyện giàu kịch tính nhưng nhân hậu.</li>\n    <li>Nhân vật đáng nhớ: Rémi, Vitalis, chú khỉ Joli-Coeur…</li>\n    <li>Giá trị giáo dục, chạm tới nhiều thế hệ độc giả.</li>\n  </ul>\n</section>\n	79000	99000	2018	suc-manh-cua-thoi-quen.epub	\N	f	\N	293dd053-07d3-4da0-8194-5851539fc66e	0	\N	NXB Văn Học	640	PUBLISHED
723391c1-d0d8-4c18-8144-00e09dba6488	2025-10-07 23:50:24.20603	2025-10-07 23:50:24.20603	\N	james-and-the-giant-peach	James and the Giant Peach	https://s3.amazonaws.com/nightjarprod/content/uploads/sites/192/2023/10/18153341/nl2oB6EbD1fHFuP2TLUHDtqs7Ux-683x1024.jpg	Câu chuyện kỳ ảo tinh nghịch của Roald Dahl về cậu bé James vượt biển trên… một quả đào khổng lồ cùng những người bạn côn trùng dễ mến. Vui nhộn, giàu tưởng tượng và ấm áp.	<section>\n  <h2>James and the Giant Peach</h2>\n  <p>\n    James rời khỏi những tháng ngày tăm tối để bước vào chuyến phiêu lưu “không tưởng”\n    trên quả đào khổng lồ. Cùng bọ rùa, cào cào, tằm tơ…, cậu học về <strong>tình bạn</strong>,\n    <strong>dũng cảm</strong> và <strong>niềm vui sống</strong>.\n  </p>\n  <ul>\n    <li>Hài hước hóm hỉnh đúng chất Roald Dahl.</li>\n    <li>Nhân vật độc đáo, minh họa đáng yêu.</li>\n    <li>Tô đậm trí tưởng tượng và sự tử tế.</li>\n  </ul>\n</section>\n	79000	99000	2019	suc-manh-cua-thoi-quen.epub	\N	f	\N	fd25cd3a-4fdd-4294-8066-8134e191a5c3	0	\N	NXB Kim Đồng	192	PUBLISHED
437a64d0-6b3f-4927-b21b-1563049a8e0c	2025-10-07 23:44:24.521617	2025-10-07 23:44:24.521617	\N	chuyen-con-meo-day-hai-au-bay	Chuyện con mèo dạy hải âu bay	https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1531668867i/12039570.jpg	Một câu chuyện ngụ ngôn hiện đại giàu nhân ái về chú mèo Zorba nhận lời hứa nuôi dưỡng chú hải âu con và dạy nó… biết bay. Ấm áp, hài hước và lay động về tình yêu thương, trách nhiệm và sự khác biệt.	<section>\n  <h2>Chuyện con mèo dạy hải âu bay</h2>\n  <p>\n    Khi một chú hải âu mẹ bị dầu loang và sắp chết, nó gửi gắm quả trứng cho mèo Zorba\n    với ba lời hứa: không ăn trứng, chăm cho nở và dạy con biết bay. Từ đó,\n    một hành trình cảm động về <strong>tình thương</strong>, <strong>lòng dũng cảm</strong> và\n    <strong>sự tôn trọng khác biệt</strong> bắt đầu.\n  </p>\n  <ul>\n    <li>Truyện ngụ ngôn hiện đại, giàu chất thơ.</li>\n    <li>Thông điệp sinh thái và nhân văn rõ nét.</li>\n    <li>Phù hợp thiếu nhi và cả người lớn.</li>\n  </ul>\n</section>\n	79000	99000	2020	suc-manh-cua-thoi-quen.epub	\N	f	\N	94304e9e-f428-48b2-a2ee-f2e892b1ec01	0	\N	NXB Kim Đồng	152	PUBLISHED
e86348f3-a2ae-4c96-9efe-be3c94641acc	2025-10-07 23:50:24.20603	2025-10-07 23:50:24.20603	\N	hai-van-dam-duoi-bien	Hai vạn dặm dưới biển	https://online.pubhtml5.com/ecry/fiwm/files/large/c2bee3c1d7017d74d56e4c36086df96d.jpg	Kinh điển khoa học – phiêu lưu của Jules Verne theo chân giáo sư Aronnax lên tàu ngầm Nautilus cùng thuyền trưởng Nemo, khám phá thế giới đại dương kỳ vĩ.	<section>\n  <h2>Hai vạn dặm dưới biển</h2>\n  <p>\n    Từ những rạn san hô huy hoàng đến xác tàu đắm, tàu ngầm <strong>Nautilus</strong> mở ra\n    một vũ trụ dưới nước giàu bí ẩn. Câu chuyện pha trộn khoa học viễn tưởng,\n    tri thức tự nhiên và những suy tư nhân văn của thuyền trưởng Nemo.\n  </p>\n  <ul>\n    <li>Thế giới biển cả được mô tả sống động, giàu chi tiết.</li>\n    <li>Ý tưởng công nghệ đi trước thời đại.</li>\n    <li>Chuyến phiêu lưu giàu tính tri thức và tưởng tượng.</li>\n  </ul>\n</section>\n	79000	99000	2021	suc-manh-cua-thoi-quen.epub	\N	f	\N	2147821d-4d63-4cad-82f6-1ccb2f38a4f4	0	\N	NXB Kim Đồng	520	PUBLISHED
7e3dc4df-f40e-49f9-a4c2-e86da793c2f1	2025-10-07 23:50:24.20603	2025-10-07 23:50:24.20603	\N	dieu-ky-dieu-cua-tiem-tap-hoa-namiya	Điều kỳ diệu của tiệm tạp hóa Namiya	https://307a0e78.vws.vegacdn.vn/view/v2/image/img.book/0/0/1/41360.jpg?v=1&w=480&h=700	Tiểu thuyết ấm áp của Keigo Higashino về một tiệm tạp hóa bí ẩn nhận thư xin lời khuyên suốt nhiều thập kỷ, nơi những số phận giao nhau và chữa lành nhau bằng thấu hiểu.	<section>\n  <h2>Điều kỳ diệu của tiệm tạp hóa Namiya</h2>\n  <p>\n    Ba thiếu niên lạc vào tiệm tạp hóa Namiya và phát hiện những lá thư từ quá khứ gửi đến\n    xin lời khuyên. Trả lời từng bức thư, họ vô tình đan dệt những <strong>kỳ tích nhỏ bé</strong>\n    giúp chữa lành nhiều cuộc đời – trong đó có chính họ.\n  </p>\n  <ul>\n    <li>Kể chuyện đan cài thời gian khéo léo, giàu cảm xúc.</li>\n    <li>Thông điệp tử tế: hiểu là bước đầu của mọi phép màu.</li>\n    <li>Phù hợp độc giả yêu truyện nhân văn – lãng mạn nhẹ.</li>\n  </ul>\n</section>\n	79000	99000	2022	suc-manh-cua-thoi-quen.epub	\N	f	\N	ce1b9c15-bedc-48b6-b83e-9c6c46c02a15	0	\N	NXB Hội Nhà Văn	408	PUBLISHED
0969920b-5282-409a-86e5-d71f3eac3eb3	2025-10-07 22:08:29.786535	2025-10-07 22:08:29.786535	\N	lich-su-viet-nam-bang-tranh-tap-3	Lịch Sử Việt Nam Bằng Tranh – Tập 3: Thời Ngô – Đinh – Tiền Lê	https://nhasachmienphi.com/images/thumbnail/nhasachmienphi-lich-su-viet-nam-bang-tranh-tap-3-thoi-nha-ngo-dinh-tien-le.jpg	Khắc họa quá trình giành và củng cố độc lập qua các triều Ngô, Đinh, Tiền Lê: từ chiến thắng Bạch Đằng (Ngô Quyền) đến xây nền chính trị – quân sự thống nhất.	<section>\n  <h2>Lịch Sử Việt Nam Bằng Tranh – Tập 3: Thời Ngô – Đinh – Tiền Lê</h2>\n  <p>\n    Các sự kiện tiêu biểu: Bạch Đằng năm 938, Đinh Bộ Lĩnh dẹp loạn 12 sứ quân,\n    lập nước Đại Cồ Việt, Lê Hoàn chống Tống. Tranh minh họa giúp ghi nhớ nhanh nhân vật và mốc thời gian.\n  </p>\n  <h3>Điểm nhấn</h3>\n  <ul>\n    <li>Sơ đồ triều đại, niên biểu súc tích.</li>\n    <li>Tranh – bản đồ trận đánh, chú giải dễ hiểu.</li>\n    <li>Hộp kiến thức mở rộng về kinh tế – văn hóa.</li>\n  </ul>\n</section>\n	79000	99000	2020	lich-su-viet-nam-3.epub	\N	f	\N	c893a27f-4cd0-482f-9935-c16a641c50af	0	\N	NXB Kim Đồng	160	PUBLISHED
f400893f-01f9-45ec-84c2-7c7ff52b2021	2025-10-07 22:00:25.046672	2025-10-07 22:00:25.046672	\N	de-men-phieu-luu-ky	Dế mèn phiêu lưu ký	https://media.metaisach.com/2025/05/de-men-phieu-luu-ky-1dbcb657.jpeg	Kiệt tác thiếu nhi của Tô Hoài kể hành trình trưởng thành của Dế Mèn: từ ngông nghênh, bồng bột đến vị tha, quả cảm. Tác phẩm giàu nhân văn, ngôn ngữ giàu hình ảnh, khơi gợi tình yêu thiên nhiên và bài học sống tử tế.	<section>\n  <h2>Dế mèn phiêu lưu ký</h2>\n  <p>\n    <strong>Dế mèn phiêu lưu ký</strong> theo chân Dế Mèn chu du khắp thế giới loài vật,\n    gặp gỡ bao bạn bè và thử thách. Qua những va vấp ấy, cậu học được lòng can đảm,\n    sự khiêm nhường và tinh thần trách nhiệm.\n  </p>\n  <h3>Giá trị nổi bật</h3>\n  <ul>\n    <li>Bài học trưởng thành: từ bốc đồng đến biết yêu thương.</li>\n    <li>Ngôn ngữ giàu hình ảnh, nhân vật sống động.</li>\n    <li>Tình yêu thiên nhiên, tinh thần hòa hiếu.</li>\n  </ul>\n  <blockquote>“Sống giữa bầy đàn, phải biết nghĩ cho nhau.”</blockquote>\n</section>\n	79000	99000	2016	de-men-phieu-luu-ky.epub	\N	f	\N	c174e1c2-dd2e-48ea-b6f2-df31ffdc2954	0	\N	NXB Kim Đồng	208	PUBLISHED
a0c2e4e6-1db6-4ab5-b944-15f5cd1e0db2	2025-10-07 22:09:21.68186	2025-10-07 22:09:21.68186	\N	lich-su-viet-nam-bang-tranh-tap-4	Lịch Sử Việt Nam Bằng Tranh – Tập 4: Thời nhà Lý	https://www.nxbtre.com.vn/Images/Book/NXBTreStoryFull_01072015_090752.jpg	Giới thiệu vương triều Lý – giai đoạn mở đầu thời kỳ độc lập tự chủ bền vững, với thành tựu văn hóa – kiến trúc – Phật giáo và chính sách trị quốc nhân văn.	<section>\n  <h2>Lịch Sử Việt Nam Bằng Tranh – Tập 4: Thời nhà Lý</h2>\n  <p>\n    Từ Lý Công Uẩn dời đô về Thăng Long đến những thành tựu văn hóa, luật pháp\n    và quân sự tiêu biểu. Tác phẩm tái hiện một giai đoạn rực rỡ của lịch sử Việt Nam\n    bằng tranh minh họa sinh động, dễ tiếp cận với độc giả trẻ.\n  </p>\n  <h3>Nội dung chính</h3>\n  <ul>\n    <li>Nhân vật và sự kiện: Lý Thái Tổ, Lý Thường Kiệt, “Nam quốc sơn hà”.</li>\n    <li>Kiến trúc – tôn giáo – pháp chế thời Lý.</li>\n    <li>Bản đồ – timeline trực quan, ôn tập nhanh cuối chương.</li>\n  </ul>\n</section>\n	79000	99000	2020	lich-su-viet-nam-4.epub	\N	f	\N	c893a27f-4cd0-482f-9935-c16a641c50af	0	\N	NXB Kim Đồng	160	PUBLISHED
c171a723-5d27-4fe5-8779-77d06375871d	2025-10-08 07:44:51.674099	2025-10-08 07:44:51.674099	\N	so-do	Số đỏ	https://book.sachgiai.com/uploads/book/tieu-thuyet-so-do/tieu-thuyet-so-do-vu-trong-phung.jpg	Tác phẩm trào phúng kinh điển của Vũ Trọng Phụng, vạch trần xã hội thành thị thời “Âu hóa” với nhân vật Xuân Tóc Đỏ – biểu tượng của sự lố lăng và giả trá.	<section>\n  <h2>Số đỏ</h2>\n  <p>\n    Với giọng văn châm biếm bậc thầy, <strong>Vũ Trọng Phụng</strong> xây dựng nhân vật \n    <em>Xuân Tóc Đỏ</em> – kẻ cơ hội nhưng được tôn vinh như người hùng trong một xã hội đảo điên.\n    Tác phẩm phản ánh sâu sắc sự suy đồi đạo đức và thói sính ngoại của tầng lớp thị dân Việt Nam trước 1945.\n  </p>\n  <ul>\n    <li>Hài hước sắc sảo, châm biếm đỉnh cao.</li>\n    <li>Nhân vật mang tính biểu tượng xã hội.</li>\n    <li>Một trong những tiểu thuyết hiện thực phê phán vĩ đại nhất Việt Nam.</li>\n  </ul>\n</section>\n	79000	99000	2020	so-do.epub	\N	f	\N	700b1699-c08e-4458-ba68-5769240cb279	0	\N	NXB Văn Học	300	PUBLISHED
9c1503d8-5de9-4905-a242-edf69a98a589	2025-10-08 07:44:51.674099	2025-10-08 07:44:51.674099	\N	nhung-ngay-tho-au	Những ngày thơ ấu	https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1630495833i/13256943.jpg	Tác phẩm tự truyện cảm động của Nguyên Hồng kể lại tuổi thơ cơ cực, khát khao tình mẫu tử và lòng thương người sâu sắc.	<section>\n  <h2>Những ngày thơ ấu</h2>\n  <p>\n    Qua lời kể của chính tác giả, <strong>Những ngày thơ ấu</strong> là hành trình tuổi nhỏ \n    đẫm nước mắt của cậu bé nghèo bị tách khỏi mẹ. Tác phẩm thấm đẫm cảm xúc và nhân ái, \n    trở thành tượng đài của văn học hiện thực Việt Nam.\n  </p>\n  <ul>\n    <li>Tự truyện chân thật, đầy xúc động.</li>\n    <li>Văn phong dung dị, cảm động, đậm chất nhân văn.</li>\n    <li>Phản ánh xã hội Việt Nam đầu thế kỷ XX qua góc nhìn trẻ thơ.</li>\n  </ul>\n</section>\n	79000	99000	2018	nhung-ngay-tho-au.epub	\N	f	\N	149a8e42-af9a-43e4-a122-cd557e884a69	0	\N	NXB Văn Học	180	PUBLISHED
02e94886-bbec-4e3b-8633-85d09af26a8f	2025-10-08 07:44:51.674099	2025-10-08 07:44:51.674099	\N	noi-buon-chien-tranh	Nỗi buồn chiến tranh	https://cdn1.fahasa.com/media/flashmagazine/images/page_images/noi_buon_chien_tranh/2020_06_05_09_45_57_1-390x510.jpg	Tiểu thuyết của Bảo Ninh về người lính trở về sau chiến tranh, đi sâu vào vết thương tâm hồn, nỗi cô đơn và ký ức mất mát của một thế hệ.	<section>\n  <h2>Nỗi buồn chiến tranh</h2>\n  <p>\n    Thông qua nhân vật <strong>Kiên</strong> – người lính trở lại đời thường sau chiến tranh –\n    <em>Bảo Ninh</em> tái hiện những ký ức tan vỡ, khát vọng yêu thương và hành trình đi tìm lại chính mình.\n    Đây là một trong những tiểu thuyết chiến tranh nhân văn và sâu sắc nhất của Việt Nam đương đại.\n  </p>\n  <ul>\n    <li>Giọng văn trữ tình, ám ảnh, xen lẫn hiện thực và hồi ức.</li>\n    <li>Phản tư về mất mát và giá trị con người trong chiến tranh.</li>\n    <li>Được dịch ra nhiều ngôn ngữ, đoạt nhiều giải thưởng quốc tế.</li>\n  </ul>\n</section>\n	79000	99000	2019	noi-buon-chien-tranh.epub	\N	f	\N	42e72d0b-8aa9-4192-901c-2bb889b42fda	0	\N	NXB Hội Nhà Văn	320	PUBLISHED
b74a2815-251a-4605-81a5-65eaf84236a6	2025-10-08 07:37:20.088951	2025-10-08 07:37:20.088951	\N	lao-hac	Lão Hạc	https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1631870884i/43320300.jpg	Truyện ngắn nổi tiếng của Nam Cao về người nông dân nghèo giữ gìn phẩm giá trong cùng cực, để lại ám ảnh nhân văn mạnh mẽ.	<section>\n  <h2>Lão Hạc</h2>\n  <p>\n    Câu chuyện lão nông cô độc bán cậu Vàng để giữ mảnh vườn cho con \n    là bi kịch nghẹn ngào của tình phụ tử và lòng tự trọng.\n    <strong>Nam Cao</strong> dựng chân dung người nghèo với nhân phẩm rạng ngời trong bóng tối.\n  </p>\n  <ul>\n    <li>Hiện thực sâu sắc, nhân đạo bền bỉ.</li>\n    <li>Nhân vật điển hình cho phẩm giá người nông dân.</li>\n    <li>Dư vị buồn mà sáng, lay động người đọc nhiều thế hệ.</li>\n  </ul>\n</section>\n	79000	99000	2020	lao-hac.epub	new	f	\N	1f33e12a-099b-40e7-998d-26df262ff470	0	\N	NXB Văn Học	140	PUBLISHED
568d28cf-4e04-48f5-bd1f-284048ef2d97	2025-10-08 07:30:53.245471	2025-10-08 07:30:53.245471	\N	cho-toi-xin-1-ve-di-tuoi-tho	Cho tôi xin 1 vé đi tuổi thơ	https://www.nxbtre.com.vn/Images/Book/nxbtre_full_08142018_091438.jpg	Tác phẩm nổi tiếng của Nguyễn Nhật Ánh, đưa người đọc “quay vé” về tuổi nhỏ trong trẻo, tinh nghịch và đầy yêu thương; một bản giao hưởng của ký ức và sự chữa lành.	<section>\n  <h2>Cho tôi xin 1 vé đi tuổi thơ</h2>\n  <p>\n    Qua góc nhìn hồn nhiên của “tớ” và “con mèo Mun”, tác giả vẽ lại thế giới \n    của trò chơi, bí mật và tình bạn. Cuốn sách nhắc ta giữ gìn phần trẻ thơ \n    để lớn lên mà không đánh mất sự tử tế và niềm vui sống.\n  </p>\n  <ul>\n    <li>Văn phong mộc mạc, dí dỏm, ấm áp.</li>\n    <li>Nhân vật đáng mến, tình huống đời thường giàu chất thơ.</li>\n    <li>Thông điệp: trưởng thành nhưng đừng quên trái tim trẻ nhỏ.</li>\n  </ul>\n</section>\n	79000	99000	2017	cho-toi-xin-1-ve.epub	new	f	\N	4d4efed8-3994-47f6-a817-164fa7366c4a	0	\N	NXB Trẻ	220	PUBLISHED
19028008-1772-4201-9242-7ddc0a64d2f8	2025-10-08 07:30:53.245471	2025-10-08 07:30:53.245471	\N	chi-pheo	Chí Phèo	https://product.hstatic.net/200000017360/product/chi-pheo_72e3f1370e484cf49b0fc94ee4ce0f80_master.jpg	Kiệt tác hiện thực phê phán của Nam Cao về bi kịch con người bị tha hóa trong xã hội nông thôn trước Cách mạng, đặt ra câu hỏi “ai cho Chí được làm người lương thiện?”.	<section>\n  <h2>Chí Phèo</h2>\n  <p>\n    Bức tranh làng Vũ Đại hiện lên với tầng tầng áp bức và định kiến. \n    <strong>Nam Cao</strong> khắc họa số phận Chí Phèo – từ anh canh điền hiền lành \n    thành “con quỷ dữ”, để rồi khao khát trở về làm người qua tình thương của Thị Nở.\n  </p>\n  <ul>\n    <li>Giọng văn sắc lạnh mà đầy nhân ái.</li>\n    <li>Nhân vật điển hình, xung đột xã hội sâu sắc.</li>\n    <li>Thông điệp về quyền làm người và khát vọng lương thiện.</li>\n  </ul>\n</section>\n	79000	99000	2020	chi-pheo.epub	new	f	\N	1f33e12a-099b-40e7-998d-26df262ff470	0	\N	NXB Văn Học	200	PUBLISHED
f9bbf57d-cde5-47e2-a052-f694a866f5a7	2025-10-08 07:52:16.612978	2025-10-08 07:52:16.612978	\N	toi-la-beto	Tôi là Bêtô	https://upload.wikimedia.org/wikipedia/vi/9/98/T%C3%B4i_l%C3%A0_B%C3%AAt%C3%B4.jpg	Tác phẩm của Nguyễn Nhật Ánh kể bằng giọng chú chó Bêtô hóm hỉnh, hiền hậu và triết lý, mở ra góc nhìn mới về tình bạn, lòng trung thành và cuộc sống bình dị.	<section>\n  <h2>Tôi là Bêtô</h2>\n  <p>\n    Dưới góc nhìn của chú chó nhỏ, thế giới con người hiện lên vừa ngộ nghĩnh vừa đáng yêu. \n    Với lối viết duyên dáng, <strong>Nguyễn Nhật Ánh</strong> gửi gắm thông điệp:\n    “Được yêu thương và biết yêu thương chính là hạnh phúc”.\n  </p>\n  <ul>\n    <li>Văn phong nhẹ nhàng, triết lý giản dị mà sâu sắc.</li>\n    <li>Nhân vật gần gũi, đối thoại tinh tế, giàu cảm xúc.</li>\n    <li>Tác phẩm phù hợp mọi lứa tuổi – đọc để mỉm cười và lặng yên.</li>\n  </ul>\n</section>\n	79000	99000	2018	toi-la-be-to.epub	\N	f	\N	4d4efed8-3994-47f6-a817-164fa7366c4a	0	\N	NXB Trẻ	240	PUBLISHED
e2bdc225-87e3-4702-877a-c2b3217af1a5	2025-10-08 07:52:16.612978	2025-10-08 07:52:16.612978	\N	vang-bong-mot-thoi	Vang bóng một thời	https://bizweb.dktcdn.net/thumb/1024x1024/100/363/455/products/vangbongmotthoinew01.jpg?v=1710306291303	Tập truyện ngắn kinh điển của Nguyễn Tuân, ca ngợi vẻ đẹp tài hoa và nhân cách người xưa, đồng thời tiếc nuối một thời vang bóng đã phai tàn.	<section>\n  <h2>Vang bóng một thời</h2>\n  <p>\n    Gồm 12 truyện ngắn đặc sắc, <em>Vang bóng một thời</em> tái hiện hình ảnh những con người tài hoa,\n    thanh cao giữa buổi giao thời, khi nếp xưa đang tàn phai trước hiện đại. \n    Với ngôn ngữ trau chuốt, tinh tế, <strong>Nguyễn Tuân</strong> thể hiện tình yêu văn hóa, chữ nghĩa và cái đẹp thuần khiết của con người.\n  </p>\n  <ul>\n    <li>Văn phong nghệ sĩ, độc đáo và giàu hình tượng.</li>\n    <li>Chủ đề về tài hoa, nhân cách và sự phôi pha của thời cuộc.</li>\n    <li>Tác phẩm tiêu biểu cho phong cách "ngông" của Nguyễn Tuân.</li>\n  </ul>\n</section>	79000	99000	2021	vang-bong-1-thoi.epub	\N	f	\N	496b3498-61f1-44dc-9531-b9b1b348ce1c	0	\N	NXB Văn Học	300	PUBLISHED
a88ee32c-8118-4f8c-8ea3-767a8fbba65c	2025-10-08 07:44:51.674099	2025-10-08 07:44:51.674099	\N	nhat-ky-dang-thuy-tram	Nhật ký Đặng Thùy Trâm	http://thcsyenlang.daitu.edu.vn/upload/s/20171222/9e548599a9f042a9ddf97b4b05fcfe9a130942946966033965.jpg	Tập nhật ký của bác sĩ liệt sĩ Đặng Thùy Trâm, ghi lại những năm tháng chiến đấu và cống hiến trong chiến tranh chống Mỹ. Mộc mạc, xúc động và chan chứa lý tưởng tuổi trẻ.	<section>\n  <h2>Nhật ký Đặng Thùy Trâm</h2>\n  <p>\n    Cuốn nhật ký của <strong>Đặng Thùy Trâm</strong> – nữ bác sĩ trẻ công tác tại chiến trường Quảng Ngãi –\n    chứa đựng những dòng tâm sự chân thực về lý tưởng, tình đồng đội và khát vọng sống đẹp.\n    Những trang viết được tìm thấy sau chiến tranh đã lay động hàng triệu trái tim.\n  </p>\n  <ul>\n    <li>Ngôn ngữ mộc mạc, chân thành, giàu cảm xúc.</li>\n    <li>Bức tranh chân thực về người phụ nữ thời chiến.</li>\n    <li>Thông điệp nhân văn, truyền cảm hứng sống và cống hiến.</li>\n  </ul>\n</section>\n	79000	99000	2020	nhat-ky-dang-thuy-tram.epub	\N	f	\N	0ee6317a-ab24-42f0-8e3f-1ba89d5f804b	0	\N	NXB Hội Nhà Văn	280	PUBLISHED
f7eea820-998f-4a95-9c66-b2912dcee70a	2025-10-08 07:33:49.548503	2025-10-08 07:33:49.548503	\N	gio-dau-mua	Gió đầu mùa	https://cdn1.fahasa.com/media/flashmagazine/images/page_images/gio_lanh_dau_mua_tai_ban_2020/2020_05_19_13_57_23_1-390x510.jpg	Tập truyện ngắn của Thạch Lam, dịu nhẹ mà thấm thía, ghi lại những khoảnh khắc nhỏ bé của đời sống thị dân và làng quê, chan chứa nhân ái.	<section>\n  <h2>Gió đầu mùa</h2>\n  <p>\n    Các truyện ngắn như “Hai đứa trẻ”, “Gió lạnh đầu mùa”… thể hiện cái nhìn \n    tinh tế của <strong>Thạch Lam</strong> về những số phận nhỏ nhoi. Không kịch tính lớn, \n    nhưng dư vị thì ở lại rất lâu: nỗi buồn hiền, lòng trắc ẩn và vẻ đẹp của điều bình thường.\n  </p>\n  <ul>\n    <li>Văn phong thanh thoát, giàu chất thơ.</li>\n    <li>Không khí Hà Nội xưa và miền quê Bắc Bộ.</li>\n    <li>Thông điệp nhân hậu, giàu xót thương.</li>\n  </ul>\n</section>\n	79000	99000	2019	gio-dau-mua.epub	new	f	\N	1c90709c-6657-4121-9e9c-ac334b9e13d6	0	\N	NXB Văn Học	220	PUBLISHED
ea8d3f41-1255-4b97-a939-27491c43adc1	2025-10-08 07:27:53.260246	2025-10-08 07:27:53.260246	\N	bup-sen-xanh	Búp sen xanh	https://product.hstatic.net/200000343865/product/2022_a6e962d1ceec452d8efaed8162fa0928_e40c26cb340a439185360675cff58ffa_29fb2374fd4d4ba896efbad85f1cf1af.jpg	Tiểu thuyết của Sơn Tùng về tuổi thơ và tuổi trẻ của Chủ tịch Hồ Chí Minh, tái hiện hành trình gieo mầm lý tưởng, nhân ái và ý chí phụng sự dân tộc.	<section>\n  <h2>Búp sen xanh</h2>\n  <p>\n    Tác phẩm đưa người đọc trở về làng Sen – Hoàng Trù, theo chân cậu bé Nguyễn Sinh Cung \n    qua những năm tháng trưởng thành, hấp thụ truyền thống gia đình và quê hương.\n    Bằng giọng văn lắng đọng, <strong>Sơn Tùng</strong> khắc họa những bước đi đầu tiên \n    của một nhân cách lớn.\n  </p>\n  <ul>\n    <li>Bối cảnh lịch sử – văn hóa Nghệ Tĩnh đầu thế kỷ XX.</li>\n    <li>Chân dung gia đình, thầy bạn và những ảnh hưởng định hình lý tưởng.</li>\n    <li>Thông điệp về lòng nhân ái, khiêm nhường và chí hướng.</li>\n  </ul>\n</section>\n	79000	99000	2021	bup-sen-xanh.epub	new	f	\N	da9d8599-1e30-4e9b-a377-784380e2ef7b	0	\N	NXB Kim Đồng	420	PUBLISHED
\.


--
-- Data for Name: promotion_categories; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.promotion_categories ("promotionsId", "categoriesId") FROM stdin;
\.


--
-- Data for Name: promotion_products; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.promotion_products ("promotionsId", "productsId") FROM stdin;
\.


--
-- Data for Name: promotion_rules; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.promotion_rules (id, "createdAt", "updatedAt", "deletedAt", user_id, order_id, discount_amount, promotion_id) FROM stdin;
\.


--
-- Data for Name: promotion_usage_logs; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.promotion_usage_logs (id, "createdAt", "updatedAt", "deletedAt", promotion_id, user_id, order_id, discount_amount) FROM stdin;
\.


--
-- Data for Name: promotions; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.promotions (id, "createdAt", "updatedAt", "deletedAt", name, code, description, type, value, valid_from, valid_to, usage_limit, usage_count, minimum_order_amount, status, is_for_new_customers, is_combinable) FROM stdin;
\.


--
-- Data for Name: read_progress; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.read_progress (id, "createdAt", "updatedAt", "deletedAt", "userId", "productId", chapter, page, "lastReadAt", status, metadata) FROM stdin;
fac736ae-4405-463a-bf5c-5ea595dc7e1e	2025-10-07 11:02:37.37792	2025-10-07 11:06:51.952249	\N	8e1bdd23-c1cc-45d2-9f1c-f5033fc6cc14	ee924371-afe9-44b6-a9d0-e3e20bdd6030	\N	\N	2025-10-07 18:06:51.951	IN_PROGRESS	{"note":"epubcfi(/6/10!/4/2[calibre_pb_4]/2/1:0)"}
eef1bb83-ac74-4f26-80bc-591d99dc1a5c	2025-10-07 16:24:02.222826	2025-10-07 16:24:02.222826	\N	8e1bdd23-c1cc-45d2-9f1c-f5033fc6cc14	be59beba-eeeb-454f-86d4-8b6a38140573	\N	\N	\N	IN_PROGRESS	{"note":"epubcfi(/6/2!/4/2[calibre_pb_0]/2/1:0)"}
1f37d5fe-468c-40bc-90e4-fe2108ff68ee	2025-10-07 18:26:00.298753	2025-10-07 18:26:20.544159	\N	8e1bdd23-c1cc-45d2-9f1c-f5033fc6cc14	4ad4cb0b-1ce4-400f-bbfb-f5fe07bcf203	\N	\N	2025-10-08 01:26:20.542	IN_PROGRESS	{"note":"epubcfi(/6/8!/4/22/1:661)"}
f302ed50-a032-47f5-8652-434d39ef3d97	2025-10-07 08:36:36.60195	2025-10-07 09:25:18.746589	\N	8e1bdd23-c1cc-45d2-9f1c-f5033fc6cc14	be23f0e3-84cb-4fb3-aaa8-9bcb8693ec69	\N	\N	2025-10-07 16:25:18.746	IN_PROGRESS	{"note":"epubcfi(/6/2!/4/4/2/2/1:0)"}
deb3ded3-c149-4657-8664-3efb4490e6b5	2025-10-07 18:45:09.099226	2025-10-07 18:51:56.812057	\N	8e1bdd23-c1cc-45d2-9f1c-f5033fc6cc14	95e1f346-923b-4956-96fa-af7ce2717eda	\N	\N	2025-10-08 01:51:56.81	IN_PROGRESS	{"note":"epubcfi(/6/2!/4/1:0)"}
\.


--
-- Data for Name: reviews; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.reviews (id, "createdAt", "updatedAt", "deletedAt", "userId", type, "referenceId", rating, content) FROM stdin;
491d64f0-59e7-4711-bb50-2373b10bd554	2025-10-07 10:04:33.675553	2025-10-07 10:04:33.675553	\N	8e1bdd23-c1cc-45d2-9f1c-f5033fc6cc14	product	be59beba-eeeb-454f-86d4-8b6a38140573	5	sách hay
e991d095-28a4-412a-898e-2f1bbd9b6127	2025-10-07 17:52:13.541004	2025-10-07 17:52:13.541004	\N	8e1bdd23-c1cc-45d2-9f1c-f5033fc6cc14	product	4ad4cb0b-1ce4-400f-bbfb-f5fe07bcf203	5	Sách hay!
\.


--
-- Data for Name: series; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.series (id, "createdAt", "updatedAt", "deletedAt", name, slug, description) FROM stdin;
\.


--
-- Data for Name: tags; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tags (id, "createdAt", "updatedAt", "deletedAt", slug, name) FROM stdin;
\.


--
-- Data for Name: tags_products_products; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tags_products_products ("tagsId", "productsId") FROM stdin;
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (id, "createdAt", "updatedAt", "deletedAt", first_name, last_name, email, username, phone, dob, gender, address, district, city, ward, avatar, password, email_verified, role) FROM stdin;
b85f96a4-b130-4f00-86fe-849f04d4a57b	2025-09-30 10:19:26.746344	2025-09-30 10:32:25.192387	\N	Tuan	Nguyen	tuan.na164367@gmail.com	\N	\N	\N	other	\N	\N	\N	\N	\N	$2b$10$bHLBx7A6xGM2YtmafsUjP.YB7W3Vm/U9YCsCSM5g0AAo1Bj8RZRa.	t	user
8e1bdd23-c1cc-45d2-9f1c-f5033fc6cc14	2025-10-07 07:46:16.097073	2025-10-07 11:52:52.800287	\N	Nguyen Anh	Tuan	tuanna@gmail.com	\N	\N	\N	other	\N	\N	\N	\N	uploads/avatars/1759837068600-7793.png	$2b$10$BINmWWMVXmrWOJmz/uRiROvrCRLysIKnckGmqv2fz2bcZ9qo24PaW	t	user
\.


--
-- Data for Name: users_groups_groups; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users_groups_groups ("usersId", "groupsId") FROM stdin;
\.


--
-- Data for Name: verification_codes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.verification_codes (id, otp, used, "createdAt", "userId") FROM stdin;
ff2154f3-ecb1-4a1c-bc0d-d860674e95a9	237907	t	2025-09-30 10:19:27.107553	b85f96a4-b130-4f00-86fe-849f04d4a57b
28d0c69e-99d3-47dc-baea-d323597ddca6	784269	t	2025-09-30 10:20:55.208163	b85f96a4-b130-4f00-86fe-849f04d4a57b
3c7ae644-ac2e-4222-af43-32cb0303ab8b	166368	t	2025-10-07 07:46:16.641835	8e1bdd23-c1cc-45d2-9f1c-f5033fc6cc14
\.


--
-- Name: permissions_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.permissions_id_seq', 6, true);


--
-- Name: order_items PK_005269d8574e6fac0493715c308; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT "PK_005269d8574e6fac0493715c308" PRIMARY KEY (id);


--
-- Name: products PK_0806c755e0aca124e67c0cf6d7d; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT "PK_0806c755e0aca124e67c0cf6d7d" PRIMARY KEY (id);


--
-- Name: verification_codes PK_18741b6b8bf1680dbf5057421d7; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.verification_codes
    ADD CONSTRAINT "PK_18741b6b8bf1680dbf5057421d7" PRIMARY KEY (id);


--
-- Name: payments PK_197ab7af18c93fbb0c9b28b4a59; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT "PK_197ab7af18c93fbb0c9b28b4a59" PRIMARY KEY (id);


--
-- Name: users_groups_groups PK_1cf09013aa7a345778eaeb5a421; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users_groups_groups
    ADD CONSTRAINT "PK_1cf09013aa7a345778eaeb5a421" PRIMARY KEY ("usersId", "groupsId");


--
-- Name: reviews PK_231ae565c273ee700b283f15c1d; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reviews
    ADD CONSTRAINT "PK_231ae565c273ee700b283f15c1d" PRIMARY KEY (id);


--
-- Name: categories PK_24dbc6126a28ff948da33e97d3b; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT "PK_24dbc6126a28ff948da33e97d3b" PRIMARY KEY (id);


--
-- Name: promotion_categories PK_27c8ed0529a4383d6301bfe4585; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.promotion_categories
    ADD CONSTRAINT "PK_27c8ed0529a4383d6301bfe4585" PRIMARY KEY ("promotionsId", "categoriesId");


--
-- Name: promotions PK_380cecbbe3ac11f0e5a7c452c34; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.promotions
    ADD CONSTRAINT "PK_380cecbbe3ac11f0e5a7c452c34" PRIMARY KEY (id);


--
-- Name: read_progress PK_3b42480dafe84127d909952e5e0; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.read_progress
    ADD CONSTRAINT "PK_3b42480dafe84127d909952e5e0" PRIMARY KEY (id);


--
-- Name: tags_products_products PK_422c61af64d7e12f7d95acd9d14; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tags_products_products
    ADD CONSTRAINT "PK_422c61af64d7e12f7d95acd9d14" PRIMARY KEY ("tagsId", "productsId");


--
-- Name: promotion_usage_logs PK_5202a15622015b803bc604f7d63; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.promotion_usage_logs
    ADD CONSTRAINT "PK_5202a15622015b803bc604f7d63" PRIMARY KEY (id);


--
-- Name: groups PK_659d1483316afb28afd3a90646e; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.groups
    ADD CONSTRAINT "PK_659d1483316afb28afd3a90646e" PRIMARY KEY (id);


--
-- Name: cart_items PK_6fccf5ec03c172d27a28a82928b; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cart_items
    ADD CONSTRAINT "PK_6fccf5ec03c172d27a28a82928b" PRIMARY KEY (id);


--
-- Name: orders PK_710e2d4957aa5878dfe94e4ac2f; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT "PK_710e2d4957aa5878dfe94e4ac2f" PRIMARY KEY (id);


--
-- Name: promotion_products PK_76f2ca2689c86075df027a14e3a; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.promotion_products
    ADD CONSTRAINT "PK_76f2ca2689c86075df027a14e3a" PRIMARY KEY ("promotionsId", "productsId");


--
-- Name: favorites PK_890818d27523748dd36a4d1bdc8; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.favorites
    ADD CONSTRAINT "PK_890818d27523748dd36a4d1bdc8" PRIMARY KEY (id);


--
-- Name: permissions PK_920331560282b8bd21bb02290df; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.permissions
    ADD CONSTRAINT "PK_920331560282b8bd21bb02290df" PRIMARY KEY (id);


--
-- Name: promotion_rules PK_9829d743976c2f9285de03ed70a; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.promotion_rules
    ADD CONSTRAINT "PK_9829d743976c2f9285de03ed70a" PRIMARY KEY (id);


--
-- Name: users PK_a3ffb1c0c8416b9fc6f907b7433; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY (id);


--
-- Name: bundles PK_a9118b2e4597aede4d5d4c43433; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bundles
    ADD CONSTRAINT "PK_a9118b2e4597aede4d5d4c43433" PRIMARY KEY (id);


--
-- Name: authors PK_d2ed02fabd9b52847ccb85e6b88; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.authors
    ADD CONSTRAINT "PK_d2ed02fabd9b52847ccb85e6b88" PRIMARY KEY (id);


--
-- Name: categories_products_products PK_df11914ffb834bdef013f7e660e; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories_products_products
    ADD CONSTRAINT "PK_df11914ffb834bdef013f7e660e" PRIMARY KEY ("categoriesId", "productsId");


--
-- Name: groups_permissions_permissions PK_e5c9c8ae4761f3985c72b880076; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.groups_permissions_permissions
    ADD CONSTRAINT "PK_e5c9c8ae4761f3985c72b880076" PRIMARY KEY ("groupsId", "permissionsId");


--
-- Name: series PK_e725676647382eb54540d7128ba; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.series
    ADD CONSTRAINT "PK_e725676647382eb54540d7128ba" PRIMARY KEY (id);


--
-- Name: tags PK_e7dc17249a1148a1970748eda99; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tags
    ADD CONSTRAINT "PK_e7dc17249a1148a1970748eda99" PRIMARY KEY (id);


--
-- Name: bundles_products_products PK_ebf06902b8123843c591aeebe16; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bundles_products_products
    ADD CONSTRAINT "PK_ebf06902b8123843c591aeebe16" PRIMARY KEY ("bundlesId", "productsId");


--
-- Name: payments REL_af929a5f2a400fdb6913b4967e; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT "REL_af929a5f2a400fdb6913b4967e" UNIQUE ("orderId");


--
-- Name: categories UQ_420d9f679d41281f282f5bc7d09; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT "UQ_420d9f679d41281f282f5bc7d09" UNIQUE (slug);


--
-- Name: products UQ_464f927ae360106b783ed0b4106; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT "UQ_464f927ae360106b783ed0b4106" UNIQUE (slug);


--
-- Name: permissions UQ_48ce552495d14eae9b187bb6716; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.permissions
    ADD CONSTRAINT "UQ_48ce552495d14eae9b187bb6716" UNIQUE (name);


--
-- Name: bundles UQ_7da4ed9b523bde1ca02ff412250; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bundles
    ADD CONSTRAINT "UQ_7da4ed9b523bde1ca02ff412250" UNIQUE (slug);


--
-- Name: promotions UQ_8ab10e580f70c3d2e2e4b31ebf2; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.promotions
    ADD CONSTRAINT "UQ_8ab10e580f70c3d2e2e4b31ebf2" UNIQUE (code);


--
-- Name: series UQ_aabf879e0e06d1b37922d5c9664; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.series
    ADD CONSTRAINT "UQ_aabf879e0e06d1b37922d5c9664" UNIQUE (slug);


--
-- Name: tags UQ_b3aa10c29ea4e61a830362bd25a; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tags
    ADD CONSTRAINT "UQ_b3aa10c29ea4e61a830362bd25a" UNIQUE (slug);


--
-- Name: permissions UQ_d090ad82a0e97ce764c06c7b312; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.permissions
    ADD CONSTRAINT "UQ_d090ad82a0e97ce764c06c7b312" UNIQUE (slug);


--
-- Name: groups UQ_eccfe767267171ae21e7cbf183d; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.groups
    ADD CONSTRAINT "UQ_eccfe767267171ae21e7cbf183d" UNIQUE (slug);


--
-- Name: authors UQ_f068a15d416578e89d41189ca25; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.authors
    ADD CONSTRAINT "UQ_f068a15d416578e89d41189ca25" UNIQUE (slug);


--
-- Name: IDX_1b46034fbd69664807cb4afb16; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_1b46034fbd69664807cb4afb16" ON public.users_groups_groups USING btree ("usersId");


--
-- Name: IDX_1e0758222f8c01385e7f6795d0; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_1e0758222f8c01385e7f6795d0" ON public.tags_products_products USING btree ("tagsId");


--
-- Name: IDX_270e39efd76d142903fd6ed528; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_270e39efd76d142903fd6ed528" ON public.users_groups_groups USING btree ("groupsId");


--
-- Name: IDX_420d9f679d41281f282f5bc7d0; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_420d9f679d41281f282f5bc7d0" ON public.categories USING btree (slug);


--
-- Name: IDX_453ee871535f687cfefbb21a63; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_453ee871535f687cfefbb21a63" ON public.groups_permissions_permissions USING btree ("permissionsId");


--
-- Name: IDX_464f927ae360106b783ed0b410; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_464f927ae360106b783ed0b410" ON public.products USING btree (slug);


--
-- Name: IDX_4da01f8378f9a95a1bb0a89b50; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_4da01f8378f9a95a1bb0a89b50" ON public.promotion_categories USING btree ("categoriesId");


--
-- Name: IDX_50bab535e2d3397c8ca26410eb; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "IDX_50bab535e2d3397c8ca26410eb" ON public.read_progress USING btree ("userId", "productId");


--
-- Name: IDX_7da4ed9b523bde1ca02ff41225; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_7da4ed9b523bde1ca02ff41225" ON public.bundles USING btree (slug);


--
-- Name: IDX_81a7bef3f211f7b318b0d624d0; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_81a7bef3f211f7b318b0d624d0" ON public.bundles_products_products USING btree ("bundlesId");


--
-- Name: IDX_9bc4b285b3324886a5d7e4cfef; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_9bc4b285b3324886a5d7e4cfef" ON public.promotion_categories USING btree ("promotionsId");


--
-- Name: IDX_a0bf88a82d8642db2496a08743; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_a0bf88a82d8642db2496a08743" ON public.promotion_products USING btree ("productsId");


--
-- Name: IDX_a67938085592f62f799437cbb4; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_a67938085592f62f799437cbb4" ON public.promotion_products USING btree ("promotionsId");


--
-- Name: IDX_b3aa10c29ea4e61a830362bd25; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_b3aa10c29ea4e61a830362bd25" ON public.tags USING btree (slug);


--
-- Name: IDX_b5a4476a30f188bf0d672b985b; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_b5a4476a30f188bf0d672b985b" ON public.categories_products_products USING btree ("productsId");


--
-- Name: IDX_befb86382f9abc7ce25d1fc73f; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_befb86382f9abc7ce25d1fc73f" ON public.tags_products_products USING btree ("productsId");


--
-- Name: IDX_dcbd028e554a81deb0a89cc3e8; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_dcbd028e554a81deb0a89cc3e8" ON public.categories_products_products USING btree ("categoriesId");


--
-- Name: IDX_dde2c71bef8cabe02d1ff29eed; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_dde2c71bef8cabe02d1ff29eed" ON public.bundles_products_products USING btree ("productsId");


--
-- Name: IDX_f068a15d416578e89d41189ca2; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_f068a15d416578e89d41189ca2" ON public.authors USING btree (slug);


--
-- Name: IDX_fa664d8f9d0293bcb3e88f5711; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX "IDX_fa664d8f9d0293bcb3e88f5711" ON public.groups_permissions_permissions USING btree ("groupsId");


--
-- Name: promotion_usage_logs FK_0d5639051c49cb031fce0bf08e3; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.promotion_usage_logs
    ADD CONSTRAINT "FK_0d5639051c49cb031fce0bf08e3" FOREIGN KEY (promotion_id) REFERENCES public.promotions(id) ON DELETE CASCADE;


--
-- Name: orders FK_151b79a83ba240b0cb31b2302d1; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT "FK_151b79a83ba240b0cb31b2302d1" FOREIGN KEY ("userId") REFERENCES public.users(id);


--
-- Name: users_groups_groups FK_1b46034fbd69664807cb4afb16f; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users_groups_groups
    ADD CONSTRAINT "FK_1b46034fbd69664807cb4afb16f" FOREIGN KEY ("usersId") REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: tags_products_products FK_1e0758222f8c01385e7f6795d08; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tags_products_products
    ADD CONSTRAINT "FK_1e0758222f8c01385e7f6795d08" FOREIGN KEY ("tagsId") REFERENCES public.tags(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: read_progress FK_247fe118d5bd86e691b90b6579d; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.read_progress
    ADD CONSTRAINT "FK_247fe118d5bd86e691b90b6579d" FOREIGN KEY ("productId") REFERENCES public.products(id);


--
-- Name: users_groups_groups FK_270e39efd76d142903fd6ed528f; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users_groups_groups
    ADD CONSTRAINT "FK_270e39efd76d142903fd6ed528f" FOREIGN KEY ("groupsId") REFERENCES public.groups(id);


--
-- Name: groups_permissions_permissions FK_453ee871535f687cfefbb21a63c; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.groups_permissions_permissions
    ADD CONSTRAINT "FK_453ee871535f687cfefbb21a63c" FOREIGN KEY ("permissionsId") REFERENCES public.permissions(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: promotion_categories FK_4da01f8378f9a95a1bb0a89b500; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.promotion_categories
    ADD CONSTRAINT "FK_4da01f8378f9a95a1bb0a89b500" FOREIGN KEY ("categoriesId") REFERENCES public.categories(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: promotion_usage_logs FK_6c48047a8a655276932894a643d; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.promotion_usage_logs
    ADD CONSTRAINT "FK_6c48047a8a655276932894a643d" FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE CASCADE;


--
-- Name: products FK_76ec85a3cf5734a18f3fecda246; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT "FK_76ec85a3cf5734a18f3fecda246" FOREIGN KEY ("authorId") REFERENCES public.authors(id);


--
-- Name: reviews FK_7ed5659e7139fc8bc039198cc1f; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.reviews
    ADD CONSTRAINT "FK_7ed5659e7139fc8bc039198cc1f" FOREIGN KEY ("userId") REFERENCES public.users(id);


--
-- Name: bundles_products_products FK_81a7bef3f211f7b318b0d624d01; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bundles_products_products
    ADD CONSTRAINT "FK_81a7bef3f211f7b318b0d624d01" FOREIGN KEY ("bundlesId") REFERENCES public.bundles(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: cart_items FK_84e765378a5f03ad9900df3a9ba; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cart_items
    ADD CONSTRAINT "FK_84e765378a5f03ad9900df3a9ba" FOREIGN KEY ("userId") REFERENCES public.users(id);


--
-- Name: categories FK_9a6f051e66982b5f0318981bcaa; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT "FK_9a6f051e66982b5f0318981bcaa" FOREIGN KEY ("parentId") REFERENCES public.categories(id) ON DELETE CASCADE;


--
-- Name: verification_codes FK_9a854eeb4598a22d554ecfe6e81; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.verification_codes
    ADD CONSTRAINT "FK_9a854eeb4598a22d554ecfe6e81" FOREIGN KEY ("userId") REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: promotion_categories FK_9bc4b285b3324886a5d7e4cfef7; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.promotion_categories
    ADD CONSTRAINT "FK_9bc4b285b3324886a5d7e4cfef7" FOREIGN KEY ("promotionsId") REFERENCES public.promotions(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: promotion_products FK_a0bf88a82d8642db2496a087435; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.promotion_products
    ADD CONSTRAINT "FK_a0bf88a82d8642db2496a087435" FOREIGN KEY ("productsId") REFERENCES public.products(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: read_progress FK_a14a142d94481aa803d2e47ac3b; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.read_progress
    ADD CONSTRAINT "FK_a14a142d94481aa803d2e47ac3b" FOREIGN KEY ("userId") REFERENCES public.users(id);


--
-- Name: promotion_products FK_a67938085592f62f799437cbb48; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.promotion_products
    ADD CONSTRAINT "FK_a67938085592f62f799437cbb48" FOREIGN KEY ("promotionsId") REFERENCES public.promotions(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: promotion_rules FK_ad155d27ac89303ba1223542f33; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.promotion_rules
    ADD CONSTRAINT "FK_ad155d27ac89303ba1223542f33" FOREIGN KEY (promotion_id) REFERENCES public.promotions(id) ON DELETE CASCADE;


--
-- Name: payments FK_af929a5f2a400fdb6913b4967e1; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT "FK_af929a5f2a400fdb6913b4967e1" FOREIGN KEY ("orderId") REFERENCES public.orders(id);


--
-- Name: categories_products_products FK_b5a4476a30f188bf0d672b985b7; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories_products_products
    ADD CONSTRAINT "FK_b5a4476a30f188bf0d672b985b7" FOREIGN KEY ("productsId") REFERENCES public.products(id);


--
-- Name: tags_products_products FK_befb86382f9abc7ce25d1fc73fa; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tags_products_products
    ADD CONSTRAINT "FK_befb86382f9abc7ce25d1fc73fa" FOREIGN KEY ("productsId") REFERENCES public.products(id);


--
-- Name: categories_products_products FK_dcbd028e554a81deb0a89cc3e8a; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories_products_products
    ADD CONSTRAINT "FK_dcbd028e554a81deb0a89cc3e8a" FOREIGN KEY ("categoriesId") REFERENCES public.categories(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: bundles_products_products FK_dde2c71bef8cabe02d1ff29eed1; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bundles_products_products
    ADD CONSTRAINT "FK_dde2c71bef8cabe02d1ff29eed1" FOREIGN KEY ("productsId") REFERENCES public.products(id);


--
-- Name: favorites FK_e747534006c6e3c2f09939da60f; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.favorites
    ADD CONSTRAINT "FK_e747534006c6e3c2f09939da60f" FOREIGN KEY ("userId") REFERENCES public.users(id);


--
-- Name: products FK_ee85be7fb0ea927918c34175c91; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT "FK_ee85be7fb0ea927918c34175c91" FOREIGN KEY ("seriesId") REFERENCES public.series(id) ON DELETE SET NULL;


--
-- Name: order_items FK_f1d359a55923bb45b057fbdab0d; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT "FK_f1d359a55923bb45b057fbdab0d" FOREIGN KEY ("orderId") REFERENCES public.orders(id) ON DELETE CASCADE;


--
-- Name: groups_permissions_permissions FK_fa664d8f9d0293bcb3e88f5711b; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.groups_permissions_permissions
    ADD CONSTRAINT "FK_fa664d8f9d0293bcb3e88f5711b" FOREIGN KEY ("groupsId") REFERENCES public.groups(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

