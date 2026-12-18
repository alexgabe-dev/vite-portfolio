import * as migration_20261124_222831_initial from './20261124_222831_initial';
import * as migration_20261124_224450_deploy_request_status from './20261124_224450_deploy_request_status';
import * as migration_20261201_144533_scheduled_article_publishing from './20261201_144533_scheduled_article_publishing';
import * as migration_20261203_150000_featured_post from './20261203_150000_featured_post';
import * as migration_20261218_005027_lead_outcomes from './20261218_005027_lead_outcomes';

export const migrations = [
  {
    up: migration_20261124_222831_initial.up,
    down: migration_20261124_222831_initial.down,
    name: '20261124_222831_initial',
  },
  {
    up: migration_20261124_224450_deploy_request_status.up,
    down: migration_20261124_224450_deploy_request_status.down,
    name: '20261124_224450_deploy_request_status',
  },
  {
    up: migration_20261201_144533_scheduled_article_publishing.up,
    down: migration_20261201_144533_scheduled_article_publishing.down,
    name: '20261201_144533_scheduled_article_publishing',
  },
  {
    up: migration_20261203_150000_featured_post.up,
    down: migration_20261203_150000_featured_post.down,
    name: '20261203_150000_featured_post',
  },
  {
    up: migration_20261218_005027_lead_outcomes.up,
    down: migration_20261218_005027_lead_outcomes.down,
    name: '20261218_005027_lead_outcomes'
  },
];
