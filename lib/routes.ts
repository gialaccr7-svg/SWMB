import { vehiclePath, articlePath, categoryPath } from '@/lib/paths';
import { seatCounts } from './catalog';
import { findVehicles } from './services/vehicle-service';
import { listArticles } from './services/article-service';
import { destinations, destinationPath } from './content/destinations';
import { seatRouteCounts, seatRouteDestinations, seatRoutePath } from './content/seat-routes';
import { rentalCategoryUpdatedAt } from './content/rental-categories';
import { seatRouteUpdatedAt } from './content/seat-route-trip-tips';
import { regionalRoutes, regionalRouteUpdatedAt } from './content/regional-routes';

/** Indexable paths only. Filter queries and API endpoints never enter the sitemap. */
export function publicPages() {
  return [
    ...[
      '/',
      '/doi-xe',
      '/bang-gia',
      '/dich-vu',
      '/xe-cuoi',
      '/thue-xe-noi-thanh-tphcm',
      '/thue-xe-di-tinh',
      '/kinh-nghiem',
      '/gioi-thieu',
      '/chinh-sach',
      '/bao-mat',
    ].map((path) => ({
      path,
      lastModified: ['/kinh-nghiem', '/bang-gia', '/dich-vu', '/xe-cuoi', '/thue-xe-noi-thanh-tphcm', '/thue-xe-di-tinh'].includes(path)
        ? regionalRouteUpdatedAt
        : undefined,
    })),
    ...destinations.map((item) => ({
      path: destinationPath(item.slug),
      lastModified: item.updatedAt,
    })),
    ...regionalRoutes.map((item) => ({ path: destinationPath(item.slug), lastModified: regionalRouteUpdatedAt })),
    ...seatRouteDestinations.flatMap((destination) =>
      seatRouteCounts.map((seats) => ({
        path: seatRoutePath(seats, destination.slug),
        lastModified: seatRouteUpdatedAt,
      })),
    ),
    ...findVehicles().map((vehicle) => ({
      path: vehiclePath(vehicle.slug),
      lastModified: vehicle.updatedAt,
    })),
    ...seatCounts.map((seats) => ({
      path: categoryPath(seats),
      lastModified: rentalCategoryUpdatedAt,
    })),
    ...listArticles().map((article) => ({
      path: articlePath(article.slug),
      lastModified: article.updatedAt ?? article.date,
    })),
  ];
}
