export const cartSchema = {
  example: {
    status: 'success',
    message: 'Request successful',
    data: {
      id: '8b2b4870-a045-481a-a74f-4eba52eddd23',
      createdAt: '2025-03-21T11:42:26.804Z',
      updatedAt: '2025-03-21T11:42:26.804Z',
      deletedAt: null,
      items: [
        {
          id: '8c5b1060-e01d-4667-8922-7699b190b12b',
          createdAt: '2025-03-21T11:46:36.241Z',
          updatedAt: '2025-03-21T11:46:36.241Z',
          deletedAt: null,
          itemType: 'series',
          referenceId: 'e4f704f9-d644-45c2-b8ae-9ac63bd0096c',
          quantity: 1,
          unitPrice: '720251',
          detail: {
            id: 'e4f704f9-d644-45c2-b8ae-9ac63bd0096c',
            name: 'Awesome Series',
            slug: 'awesome-series',
            products: [
              {
                id: '15c89560-58e0-4540-a65a-972d74a671e7',
                title: 'Fantastic Granite Fish',
                slug: 'fantastic-granite-fish',
                price: 295362,
                year: 2025,
              },
              // ...
            ],
          },
        },
        {
          id: 'b6e2c152-3f32-4718-a92a-5de5d3748beb',
          itemType: 'bundle',
          referenceId: '1cb9c5a2-cbf2-4cee-a71d-21281681a2c4',
          quantity: 1,
          unitPrice: '994133',
          detail: {
            id: '1cb9c5a2-cbf2-4cee-a71d-21281681a2c4',
            name: 'Sleek Bundle',
            slug: 'sleek-bundle',
            products: [
              {
                id: '518bd5f2-5c95-42c8-94e0-f509adf90410',
                title: 'Sleek Ceramic Bacon',
                slug: 'sleek-ceramic-bacon',
                price: 273882,
                year: 2024,
              },
              // ...
            ],
          },
        },
        {
          id: '72499b3e-80e1-416f-bcfb-a6ca01fd826d',
          itemType: 'product',
          referenceId: '518bd5f2-5c95-42c8-94e0-f509adf90410',
          quantity: 5,
          unitPrice: '273882',
          detail: {
            id: '518bd5f2-5c95-42c8-94e0-f509adf90410',
            title: 'Sleek Ceramic Bacon',
            slug: 'sleek-ceramic-bacon',
            price: 273882,
            year: 2024,
            author: {
              id: '30c52516-59a4-4f5b-80cd-fdbd85134426',
              name: 'Stuart Torphy',
              slug: 'stuart-torphy',
            },
            categories: [
              {
                id: '321a9342-30bb-465b-ad33-3a7de65ebed5',
                name: 'Health',
                slug: 'health',
              },
            ],
            series: {
              id: '064234bf-8830-4698-940e-83393c3cefe4',
              name: 'Generic Series',
              slug: 'generic-series',
            },
          },
        },
      ],
    },
  },
};
