import {defineType, defineField, defineArrayMember} from 'sanity'

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'shopierId',
      title: 'Shopier Product ID',
      type: 'string',
      description: 'Unique product ID on Shopier (e.g. 50889763)',
    }),
    defineField({
      name: 'shopierUrl',
      title: 'Shopier Product URL',
      type: 'url',
      description: 'Direct checkout URL on Shopier (e.g. https://www.shopier.com/klevertextile/50889763)',
    }),
    defineField({
      name: 'price',
      title: 'Price (TRY)',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: 'currency',
      title: 'Currency',
      type: 'string',
      initialValue: 'TRY',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Mutfak & Şef', value: 'kitchen'},
          {title: 'Otel Tekstili', value: 'hotel'},
          {title: 'Spa & Wellness', value: 'spa'},
          {title: 'Kurumsal & Servis', value: 'corporate'},
        ],
      },
    }),
    defineField({
      name: 'badge',
      title: 'Badge Label',
      type: 'string',
      description: 'Optional badge (e.g. "Yeni", "Özel Üretim", "En Çok Satan")',
    }),
    defineField({
      name: 'minOrder',
      title: 'Minimum Order Quantity',
      type: 'number',
      initialValue: 1,
    }),
    defineField({
      name: 'inStock',
      title: 'In Stock',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'stockQuantity',
      title: 'Stock Quantity',
      type: 'number',
      initialValue: 100,
    }),
    defineField({
      name: 'imageUrl',
      title: 'Image URL (from Shopier/CDN)',
      type: 'url',
    }),
    defineField({
      name: 'images',
      title: 'Uploaded Images',
      description: 'Product photo gallery (the first image serves as the main cover)',
      type: 'array' as const,
      of: [
        defineArrayMember({
          type: 'image' as const,
          options: {
            hotspot: true,
          },
        }),
      ],
    }),
    defineField({
      name: 'image',
      title: 'Uploaded Image (Legacy)',
      type: 'image' as const,
      hidden: true,
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text' as const,
      rows: 5,
    }),
    defineField({
      name: 'specs',
      title: 'Specifications / Details',
      type: 'array' as const,
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'customizable',
      title: 'Custom Logo / Embroidery Available',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'variations',
      title: 'Variations / Silhouettes',
      type: 'array' as const,
      description: 'Product style variations (e.g. Full Bib Apron vs Waist Apron)',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'variation',
          title: 'Variation',
          fields: [
            {name: 'id', title: 'Variation ID', type: 'string'},
            {name: 'name', title: 'Name (EN)', type: 'string'},
            {name: 'nameTr', title: 'Name (TR)', type: 'string'},
            {name: 'price', title: 'Price (Optional Override)', type: 'number'},
            {name: 'imageUrl', title: 'Preview Image URL', type: 'url'},
          ],
        }),
      ],
    }),
    defineField({
      name: 'seo',
      title: 'SEO Settings',
      type: 'seo',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      price: 'price',
      currency: 'currency',
      media: 'images.0',
    },
    prepare({title, price, currency, media}) {
      return {
        title,
        subtitle: `${price ?? 0} ${currency ?? 'TRY'}`,
        media,
      }
    },
  },
})
