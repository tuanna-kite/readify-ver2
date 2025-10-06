export interface CreateCategoryRequest {
    name?: string
    description?: string
    parentId?: string
    slug?: string
}

export interface UpdateCategoryRequest {
    name?: string
    description?: string
    parentId?: string
    slug?: string
}

export interface PaginateCategoriesParams {
    page?: number
    limit?: number
    sortBy?: string
    sortOrder?: 'ASC' | 'DESC'
    search?: string
    isParent?: boolean
    parentId?: string
    slug?: string
}

export interface Category {
    id: string
    name: string
    description?: string
    parentId?: string
    slug: string
    createdAt: string
    updatedAt: string
}

export interface PaginatedCategoriesResponse {
    data: {
        items: Category[]
        meta: {
            limit: number
            total: number
            page: number
            totalPages: number
            hasNextPage: boolean
            hasPreviousPage: boolean
        }
    }
}
  