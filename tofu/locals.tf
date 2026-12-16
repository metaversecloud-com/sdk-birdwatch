locals {
  terrakube_role_arns = { for key, id in var.accounts : key => "arn:aws:iam::${id}:role/terrakube-role" }

  tags = {
    App       = var.app_name
    ManagedBy = "terrakube"
    Repo      = "metaversecloud-com/${var.app_name}"
  }
}
