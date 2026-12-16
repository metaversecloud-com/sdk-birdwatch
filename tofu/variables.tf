# No resources yet: only what providers.tf needs. When this app gets AWS
# resources, copy them (and their variables) from sdk-ai-boilerplate's tofu/.

variable "app_name" {
  description = "Repository name. Used for tags and for the STS session name on every assumed role."
  type        = string
  default     = "sdk-birdwatch"
}

variable "region" {
  type    = string
  default = "us-east-1"
}

variable "accounts" {
  description = <<-EOT
    AWS accounts this app is deployed into. The KEYS are fixed: providers.tf
    declares one aliased provider per key and Terraform cannot build provider
    configurations dynamically, so adding an account means adding a provider
    block and the resources that use it, not just an entry here.
  EOT
  type = object({
    dev         = string
    topia_prod  = string
    stride_prod = string
    sspace_prod = string
  })
  default = {
    dev         = "368076259134"
    topia_prod  = "471112828260"
    stride_prod = "637423291416"
    sspace_prod = "637423330669"
  }
}
